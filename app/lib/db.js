
import mongoose from "mongoose";
import * as dns from "node:dns";

const configuredDnsServers = process.env.MONGODB_DNS_SERVERS
  ?.split(/[,\s]+/)
  .map((server) => server.trim())
  .filter(Boolean);

const dnsServers = configuredDnsServers?.length
  ? configuredDnsServers
  : ["8.8.8.8", "1.1.1.1"];

function configureDns() {
  try {
    dns.setServers(dnsServers);
  } catch (error) {
    console.error("Invalid MONGODB_DNS_SERVERS; using default DNS servers:", error);
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  }
}

configureDns();

const MONGODB_URI = process.env.DATABASE_URL;

if (!MONGODB_URI) {
  throw new Error("DATABASE_URL is missing in .env");
}

function normalizeMongoUri(uri) {
  return uri.replace(
    /(mongodb(?:\+srv)?:\/\/[^/?#]+)\/{2,}(?=[^/?#])/i,
    "$1/"
  );
}

const normalizedMongoUri = normalizeMongoUri(MONGODB_URI);

const cached = global.mongoose || {
  conn: null,
  promise: null,
};

global.mongoose = cached;

export async function connectDB(options = {}) {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (cached.conn && mongoose.connection.readyState !== 1) {
    cached.conn = null;
  }

  if (!cached.promise) {
    cached.promise = (async () => {
      const bounded = Boolean(options.serverSelectionTimeoutMS);
      const attempts = bounded ? 1 : 3;
      for (let attempt = 1; attempt <= attempts; attempt += 1) {
        configureDns();

        try {
          return await mongoose.connect(normalizedMongoUri, {
            serverSelectionTimeoutMS:
              options.serverSelectionTimeoutMS ?? 15000,
            bufferCommands: false,
          });
        } catch (error) {
          const isTransientSrvFailure =
            error?.code === "ECONNREFUSED" ||
            /querySrv|ECONNREFUSED/i.test(error?.message || "");

          if (!isTransientSrvFailure || attempt === attempts) {
            throw error;
          }

          await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
        }
      }
    })();
  }

  try {
    cached.conn = await cached.promise;
    console.log("MongoDB connected successfully!");
    return cached.conn;
  } catch (error) {
    cached.promise = null;
    console.error("MONGODB CONNECTION ERROR:", error);
    throw error;
  }
}
