const fs = require("node:fs");

const text = fs.readFileSync(".env", "utf8");
const values = {};

for (const line of text.split(/\r?\n/)) {
  const separator = line.indexOf("=");
  if (separator > 0) {
    values[line.slice(0, separator).trim()] = line.slice(separator + 1).trim();
  }
}

for (const key of ["DATABASE_URL", "MONGODB_DNS_SERVERS", "SESSION_SECRET"]) {
  console.log(`${key}: ${values[key] ? "set" : "missing"}`);
}

if (values.DATABASE_URL) {
  try {
    const url = new URL(values.DATABASE_URL);
    console.log(`DATABASE_URL protocol: ${url.protocol}`);
    console.log(`DATABASE_URL host: ${url.hostname}`);
    const authorityEnd = values.DATABASE_URL.indexOf("@");
    const pathStart = values.DATABASE_URL.indexOf("/", authorityEnd + 1);
    const rawPath = pathStart >= 0 ? values.DATABASE_URL.slice(pathStart) : "";
    console.log(`DATABASE_URL path leading slash count: ${rawPath.match(/^\/+/)?.[0].length || 0}`);
    console.log(`DATABASE_URL database shape: ${rawPath.replace(/^\/+/, "").split(/[/?#]/)[0] ? "present" : "missing"}`);
    console.log(`DATABASE_URL username present: ${Boolean(url.username)}`);
    console.log(`DATABASE_URL password present: ${Boolean(url.password)}`);
  } catch {
    console.log("DATABASE_URL parse: invalid");
  }
}

console.log(
  `MONGODB_DNS_SERVERS count: ${(values.MONGODB_DNS_SERVERS || "").split(/[,\s]+/).filter(Boolean).length}`
);
console.log(
  `MONGODB_DNS_SERVERS format valid: ${(/^(?:\d{1,3}\.){3}\d{1,3}(?:[,\s]+(?:\d{1,3}\.){3}\d{1,3})*$/.test((values.MONGODB_DNS_SERVERS || "").replace(/["']/g, "").trim()))}`
);
