const dns = require("node:dns");
const mongoose = require("mongoose");

const servers = (process.env.MONGODB_DNS_SERVERS || "")
  .split(/[,\s]+/)
  .filter(Boolean);

dns.setServers(servers.length ? servers : ["8.8.8.8", "1.1.1.1"]);

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is missing");
  }

  const normalizedUri = process.env.DATABASE_URL.replace(
    /(mongodb(?:\+srv)?:\/\/[^/?#]+)\/{2,}(?=[^/?#])/i,
    "$1/"
  );
  const uri = new URL(normalizedUri);
  if (uri.protocol !== "mongodb+srv:") {
    throw new Error("DATABASE_URL is not an SRV connection string");
  }
  if (!uri.hostname) {
    throw new Error("DATABASE_URL host is missing");
  }
  if (!uri.username || !uri.password) {
    throw new Error("DATABASE_URL credentials are incomplete");
  }
  if (!uri.pathname || uri.pathname === "/") {
    throw new Error("DATABASE_URL database is missing");
  }

  const authSource = uri.searchParams.get("authSource");
  console.log(`URI format: valid mongodb+srv`);
  console.log(`URI database: ${uri.pathname.slice(1)}`);
  console.log(`URI authSource: ${authSource || "not specified (MongoDB default)"}`);
  console.log(`URI credentials: present`);

  const records = await dns.promises.resolveSrv(`_mongodb._tcp.${uri.hostname}`);
  console.log(`SRV resolved: ${records.length} records`);

  await mongoose.connect(normalizedUri, {
    serverSelectionTimeoutMS: 15000,
  });
  await mongoose.connection.db.admin().ping();
  console.log(`MongoDB ping: success`);
  console.log(`Connected database: ${mongoose.connection.name}`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  if (error.code === 8000 || error.codeName === "AtlasError" ||
      /authentication failed|bad auth/i.test(error.message || "")) {
    console.error("MongoDB test failed: authentication failed (code 8000). Verify Atlas username, password, authSource, and database user permissions.");
  } else if (/ECONNREFUSED|querySrv/i.test(error.message || "")) {
    console.error("MongoDB test failed: DNS/SRV resolution was refused.");
  } else if (/timed out|ETIMEOUT/i.test(error.message || "")) {
    console.error("MongoDB test failed: server selection timed out.");
  } else if (/ENOTFOUND/i.test(error.message || "")) {
    console.error("MongoDB test failed: host could not be resolved.");
  } else {
    console.error(`MongoDB test failed: ${error.name}: ${error.code || "no code"}`);
  }
  await mongoose.disconnect();
  process.exitCode = 1;
});
