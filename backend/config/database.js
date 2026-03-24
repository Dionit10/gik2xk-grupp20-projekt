/* config/database.js
   ──────────────────────────────────────────────────────────
   Konfigurerar Sequelize med SQLite som databasmotor.
   Databasen sparas lokalt i filen webshop.db.
   ────────────────────────────────────────────────────────── */

const { Sequelize } = require("sequelize");
const path = require("path");

// Skapa en Sequelize-instans kopplad till en lokal SQLite-fil
const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: path.join(__dirname, "..", "webshop.db"), // Databasen hamnar i backend/webshop.db
  logging: false, // Sätt till console.log för att se SQL-frågor vid felsökning
});

module.exports = sequelize;
