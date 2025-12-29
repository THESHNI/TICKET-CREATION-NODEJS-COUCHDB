// CouchDB connection
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const nano = require("nano");
require("dotenv").config();

if (!process.env.COUCHDB_URL) {
  throw new Error("COUCHDB_URL is not defined in .env");
}

if (!process.env.DB_NAME) {
  throw new Error("DB_NAME is not defined in .env");
}

const couch = nano({
  url: process.env.COUCHDB_URL,
  requestDefaults: {
    timeout: 60000
  }
});

const db = couch.db.use(process.env.DB_NAME);

module.exports = db;

/*const nano = require('nano');
const https = require('https');
require('dotenv').config();

const agent = new https.Agent({
  rejectUnauthorized: false
});

const couch = nano({
  url: process.env.COUCHDB_URL,
  requestDefaults: {
    timeout: 60000,
    agent
  }
});

const db = couch.db.use(process.env.DB_NAME);
module.exports = db;*/
