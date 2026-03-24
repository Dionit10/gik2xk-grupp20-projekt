/* models/CartRow.js
   ──────────────────────────────────────────────────────────
   Sequelize-modell för kopplingstabellen "cart_rows".
   Denna tabell hanterar många-till-många-förhållandet mellan
   Cart och Product. Varje rad representerar en produkt i en
   specifik varukorg, med antal (amount).
   ────────────────────────────────────────────────────────── */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const CartRow = sequelize.define(
  "cart_row",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    amount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: { args: [1], msg: "Antal måste vara minst 1" },
      },
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    cart_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    underscored: true,
    timestamps: true,
  }
);

module.exports = CartRow;
