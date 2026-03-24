/* services/productService.js
   ──────────────────────────────────────────────────────────
   Service-lager för produktrelaterad logik.
   Hanterar CRUD-operationer för produkter samt betygsättning.
   Fungerar som mellanhand mellan routes och Sequelize-modeller.
   ────────────────────────────────────────────────────────── */

const { Product, Rating, User } = require("../models");

/* ─── Hjälpfunktion: Formatera produkt med snittbetyg ────
   Likt _cleanPost i bloggen – rensar och beräknar snittbetyg
   utifrån alla betyg som tillhör produkten. */
function _cleanProduct(product) {
  const plain = product.get({ plain: true });

  // Beräkna snittbetyg från alla ratings
  if (plain.ratings && plain.ratings.length > 0) {
    const sum = plain.ratings.reduce((acc, r) => acc + r.rating, 0);
    plain.averageRating = Math.round((sum / plain.ratings.length) * 10) / 10;
  } else {
    plain.averageRating = 0;
  }

  return plain;
}

/* ─── Hämta alla produkter ───────────────────────────────
   Returnerar alla produkter inklusive deras betyg.
   Stöd för paginering via offset/limit och sortering. */
async function getAll(options = {}) {
  const { page = 1, limit = 12, sort = "created_at", order = "DESC" } = options;
  const offset = (page - 1) * limit;

  const { rows, count } = await Product.findAndCountAll({
    include: [{ model: Rating, as: "ratings" }],
    order: [[sort, order]],
    limit: parseInt(limit),
    offset: parseInt(offset),
  });

  const products = rows.map(_cleanProduct);

  return {
    products,
    totalPages: Math.ceil(count / limit),
    currentPage: parseInt(page),
    totalProducts: count,
  };
}

/* ─── Hämta en produkt med alla betyg ────────────────────
   Inkluderar samtliga betyg (ratings) som hör till produkten,
   enligt kravspecifikationens krav på detaljvy. */
async function getById(id) {
  const product = await Product.findByPk(id, {
    include: [
      {
        model: Rating,
        as: "ratings",
        include: [
          {
            model: User,
            as: "user",
            attributes: ["id", "first_name", "last_name"],
          },
        ],
      },
    ],
  });

  if (!product) return null;
  return _cleanProduct(product);
}

/* ─── Skapa ny produkt ───────────────────────────────────
   Tar emot produktdata (title, description, price, imageUrl)
   och skapar en ny post i databasen. */
async function create(productData) {
  const product = await Product.create(productData);
  return product;
}

/* ─── Uppdatera befintlig produkt ────────────────────────
   Hittar produkten via id och uppdaterar givna fält. */
async function update(id, productData) {
  const product = await Product.findByPk(id);
  if (!product) return null;

  await product.update(productData);
  return await getById(id); // Returnera produkten med betyg
}

/* ─── Ta bort produkt ────────────────────────────────────
   Raderar produkten och alla tillhörande betyg. */
async function remove(id) {
  const product = await Product.findByPk(id);
  if (!product) return null;

  // Ta bort alla betyg kopplade till produkten först
  await Rating.destroy({ where: { product_id: id } });
  await product.destroy();
  return true;
}

/* ─── Betygsätt en produkt ──────────────────────────────
   Skapar ett nytt betyg kopplat till en produkt.
   Returnerar uppdaterad produktdata med nytt snittbetyg. */
async function addRating(productId, ratingValue, userId = null) {
  await Rating.create({
    rating: ratingValue,
    product_id: productId,
    user_id: userId,
  });

  // Returnera uppdaterad produkt med alla betyg
  return await getById(productId);
}

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
  addRating,
};
