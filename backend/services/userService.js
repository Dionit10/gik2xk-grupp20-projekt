/* services/userService.js
   ──────────────────────────────────────────────────────────
   Service-lager för användarrelaterad logik.
   Hanterar CRUD-operationer samt inloggning med bcrypt.
   ────────────────────────────────────────────────────────── */

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { User } = require("../models");

// Hemlig nyckel för JWT-tokens (bör ligga i .env i produktion)
const JWT_SECRET = "gik2xk-webshop-secret-key-2026";
const SALT_ROUNDS = 10;

/* ─── Hämta alla användare ───────────────────────────────
   Returnerar alla användare utan lösenordsfältet. */
async function getAll() {
  const users = await User.findAll({
    attributes: { exclude: ["password"] },
  });
  return users;
}

/* ─── Hämta en användare via id ──────────────────────────
   Exkluderar lösenord ur svaret. */
async function getById(id) {
  const user = await User.findByPk(id, {
    attributes: { exclude: ["password"] },
  });
  return user;
}

/* ─── Skapa ny användare (registrera) ────────────────────
   Hashar lösenordet med bcrypt innan det lagras.
   Returnerar användaren utan lösenordsfältet. */
async function create(userData) {
  // Hasha lösenordet
  const hashedPassword = await bcrypt.hash(userData.password, SALT_ROUNDS);

  const user = await User.create({
    ...userData,
    password: hashedPassword,
  });

  // Returnera utan lösenord
  const { password, ...userWithoutPassword } = user.get({ plain: true });
  return userWithoutPassword;
}

/* ─── Uppdatera användare ────────────────────────────────
   Om lösenord skickas med hashas det på nytt. */
async function update(id, userData) {
  const user = await User.findByPk(id);
  if (!user) return null;

  // Om lösenord ska uppdateras, hasha det
  if (userData.password) {
    userData.password = await bcrypt.hash(userData.password, SALT_ROUNDS);
  }

  await user.update(userData);

  const { password, ...userWithoutPassword } = user.get({ plain: true });
  return userWithoutPassword;
}

/* ─── Ta bort användare ──────────────────────────────────*/
async function remove(id) {
  const user = await User.findByPk(id);
  if (!user) return null;

  await user.destroy();
  return true;
}

/* ─── Logga in ──────────────────────────────────────────
   Verifierar e-post och lösenord.
   Returnerar en JWT-token vid lyckad inloggning. */
async function login(email, password) {
  const user = await User.findOne({ where: { email } });
  if (!user) return null;

  // Jämför inmatat lösenord med hashat lösenord i databasen
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return null;

  // Skapa JWT-token som gäller i 24 timmar
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: "24h" }
  );

  const { password: pw, ...userWithoutPassword } = user.get({ plain: true });
  return { user: userWithoutPassword, token };
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  login,
  JWT_SECRET,
};
