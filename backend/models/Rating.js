/* models/Rating.js
   ──────────────────────────────────────────────────────────
   Sequelize-modell för tabellen "ratings".
   Lagrar betyg (1-5) som en användare ger till en produkt.
   Relationer:
     - En Rating tillhör en Product (via product_id FK)
     - En Rating tillhör en User (via user_id FK) – utökad variant
   ────────────────────────────────────────────────────────── */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Rating = sequelize.define(
  "rating",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    rating: {
      type: DataTypes.DOUBLE,
      allowNull: false,
      validate: {
        min: { args: [1], msg: "Betyg måste vara minst 1" },
        max: { args: [5], msg: "Betyg får vara max 5" },
      },
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    user_id: {
      // Utökad variant: lagrar vilken användare som gav betyget
      type: DataTypes.INTEGER,
      allowNull: true,
    },
  },
  {
    underscored: true,
    timestamps: true,
  }
);

module.exports = Rating;
