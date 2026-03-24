/* models/index.js
   ──────────────────────────────────────────────────────────
   Central fil som importerar alla modeller och definierar
   relationerna (associations) mellan dem.

   TEKNISKT KRAV: Sequelize ORM används som mellanlager
   mellan databasen (SQLite) och resterande backend.
   
   Relationer enligt UML-diagrammet i projektbeskrivningen:
   - User 1:N Cart        (en användare kan ha flera varukorgar)
   - Cart 1:N CartRow     (en varukorg kan ha flera rader/produkter)
   - Product 1:N CartRow  (en produkt kan finnas i flera varukorgsrader)
   - Product 1:N Rating   (en produkt kan ha flera betyg)
   - User 1:N Rating      (en användare kan ge flera betyg – utökad variant)
   ────────────────────────────────────────────────────────── */

const sequelize = require("../config/database");
const User = require("./User");
const Product = require("./Product");
const Cart = require("./Cart");
const CartRow = require("./CartRow");
const Rating = require("./Rating");

// ── User ↔ Cart (1:N) ──────────────────────────────────
// En användare kan ha flera varukorgar
User.hasMany(Cart, { foreignKey: "user_id" });
Cart.belongsTo(User, { foreignKey: "user_id" });

// ── Cart ↔ CartRow (1:N) ────────────────────────────────
// En varukorg kan innehålla flera rader (produkter)
Cart.hasMany(CartRow, { foreignKey: "cart_id" });
CartRow.belongsTo(Cart, { foreignKey: "cart_id" });

// ── Product ↔ CartRow (1:N) ─────────────────────────────
// En produkt kan finnas i flera varukorgsrader
Product.hasMany(CartRow, { foreignKey: "product_id" });
CartRow.belongsTo(Product, { foreignKey: "product_id" });

// ── Product ↔ Rating (1:N) ──────────────────────────────
// En produkt kan ha flera betyg
Product.hasMany(Rating, { foreignKey: "product_id" });
Rating.belongsTo(Product, { foreignKey: "product_id" });

// ── User ↔ Rating (1:N) ────────────────────────────────
// En användare kan ge flera betyg (utökad variant)
User.hasMany(Rating, { foreignKey: "user_id" });
Rating.belongsTo(User, { foreignKey: "user_id" });

// Exportera alla modeller och sequelize-instansen
module.exports = {
  sequelize,
  User,
  Product,
  Cart,
  CartRow,
  Rating,
};
