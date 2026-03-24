/* routes/productRoutes.js
   ──────────────────────────────────────────────────────────
   API-routes för produkter.
   Endpoints enligt kravspecifikationen:
     GET    /products          – Hämta alla produkter (med paginering/sortering)
     GET    /products/:id      – Hämta en produkt med alla betyg
     POST   /products          – Skapa ny produkt
     PUT    /products/:id      – Uppdatera produkt
     DELETE /products/:id      – Ta bort produkt
     POST   /products/:id/rate – Betygsätt en produkt
   ────────────────────────────────────────────────────────── */

const express = require("express");
const router = express.Router();
const productService = require("../services/productService");

/* ─── GET /products ──────────────────────────────────────
   Hämta alla produkter med stöd för paginering och sortering.
   Query-parametrar: page, limit, sort, order */
router.get("/", async (req, res) => {
  try {
    const { page, limit, sort, order } = req.query;
    const result = await productService.getAll({ page, limit, sort, order });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta produkter" });
  }
});

/* ─── GET /products/:id ──────────────────────────────────
   Hämta en enskild produkt inklusive samtliga betyg.
   Används för detaljvy-sidan. */
router.get("/:id", async (req, res) => {
  try {
    const product = await productService.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: "Produkten hittades inte" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta produkten" });
  }
});

/* ─── POST /products ─────────────────────────────────────
   Skapa en ny produkt. Body ska innehålla:
   { title, description, price, imageUrl } */
router.post("/", async (req, res) => {
  try {
    const product = await productService.create(req.body);
    res.status(201).json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* ─── PUT /products/:id ──────────────────────────────────
   Uppdatera en befintlig produkt. */
router.put("/:id", async (req, res) => {
  try {
    const product = await productService.update(req.params.id, req.body);
    if (!product) {
      return res.status(404).json({ error: "Produkten hittades inte" });
    }
    res.json(product);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* ─── DELETE /products/:id ───────────────────────────────
   Ta bort en produkt och dess betyg. */
router.delete("/:id", async (req, res) => {
  try {
    const result = await productService.remove(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Produkten hittades inte" });
    }
    res.json({ message: "Produkten har tagits bort" });
  } catch (error) {
    res.status(500).json({ error: "Kunde inte ta bort produkten" });
  }
});

/* ─── POST /products/:id/rate ────────────────────────────
   Betygsätt en produkt. Body: { rating, userId (valfritt) }
   rating ska vara ett värde mellan 1 och 5. */
router.post("/:id/rate", async (req, res) => {
  try {
    const { rating, userId } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: "Betyg måste vara mellan 1 och 5" });
    }

    const product = await productService.addRating(
      req.params.id,
      rating,
      userId || null
    );

    if (!product) {
      return res.status(404).json({ error: "Produkten hittades inte" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte betygsätta produkten" });
  }
});

module.exports = router;
