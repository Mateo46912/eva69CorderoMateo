const Database = require("better-sqlite3");
const fs = require("fs");
const path = require("path");

const db = new Database(path.join(__dirname, "pedidos.db"));

const esquema = fs.readFileSync(
    path.join(__dirname, "esquema.sql"),
    "utf8"
);

db.exec(esquema);

module.exports = db;

