/* models/Cart.js
   ──────────────────────────────────────────────────────────
   Sequelize-modell för tabellen "carts".
   En varukorg tillhör en användare och kan vara betald eller ej.
   Fältet "payed" anger om varukorgen har betalats (true/false).
   Relationer:
     - En Cart tillhör en User (via user_id FK)
     - En Cart har många CartRow
   ────────────────────────────────────────────────────────── */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Cart = sequelize.define(
  "cart",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    payed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    underscored: true,
    timestamps: true,
  }
);

module.exports = Cart;
