/* models/Product.js
   ──────────────────────────────────────────────────────────
   Sequelize-modell för tabellen "products".
   Varje produkt har titel, beskrivning, pris och en bild-URL.
   Relationer:
     - En Product har många Rating
     - En Product kan finnas i många CartRow (koppling till varukorgar)
   ────────────────────────────────────────────────────────── */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Product = sequelize.define(
  "product",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Produktnamn får inte vara tomt" },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    price: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      validate: {
        min: { args: [0], msg: "Pris måste vara positivt" },
      },
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    underscored: true,
    timestamps: true,
  }
);

module.exports = Product;
