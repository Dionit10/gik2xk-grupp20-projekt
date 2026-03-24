/* models/User.js
   ──────────────────────────────────────────────────────────
   Sequelize-modell för tabellen "users".
   Innehåller användarinformation: namn, e-post och lösenord.
   Relationer:
     - En User har många Cart (en användare kan ha flera varukorgar)
     - En User har många Rating (en användare kan betygsätta produkter)
   ────────────────────────────────────────────────────────── */

const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define(
  "user",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Förnamn får inte vara tomt" },
      },
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: { msg: "Efternamn får inte vara tomt" },
      },
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: "Ogiltig e-postadress" },
      },
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: {
          args: [6, 255],
          msg: "Lösenord måste vara minst 6 tecken",
        },
      },
    },
    role: {
      // Möjliggör skillnad mellan vanlig användare och admin
      type: DataTypes.STRING,
      defaultValue: "customer",
      allowNull: false,
    },
  },
  {
    // Aktiverar Sequelizes automatiska created_at och updated_at
    underscored: true,
    timestamps: true,
  }
);

module.exports = User;
