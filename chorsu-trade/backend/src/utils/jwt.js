const { randomBytes } = require("crypto");
const jwt = require("jsonwebtoken");

// The sample values are public in this repository: anyone could sign a token with them.
const PUBLIC_SECRETS = ["dev-secret-change-me", "change-this-to-a-long-random-string"];

let SECRET = process.env.JWT_SECRET;
if (!SECRET || PUBLIC_SECRETS.includes(SECRET)) {
  SECRET = randomBytes(32).toString("hex");
  console.warn("JWT_SECRET is not set: using a random one, so everyone is logged out on restart. Set it in .env before deploying.");
}
const EXPIRES_IN = "7d";

function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN });
}

function verifyToken(token) {
  return jwt.verify(token, SECRET);
}

module.exports = { signToken, verifyToken };
