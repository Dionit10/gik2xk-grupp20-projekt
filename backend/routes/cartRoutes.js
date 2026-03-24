/* routes/cartRoutes.js
   ──────────────────────────────────────────────────────────
   API-routes för varukorgen.
   Endpoints:
     POST   /cart/addProduct       – Lägg till produkt i varukorg
     GET    /cart/:userId          – Hämta varukorg för en användare
     PUT    /cart/row/:cartRowId   – Uppdatera antal i varukorgsrad
     DELETE /cart/row/:cartRowId   – Ta bort rad från varukorgen
   ────────────────────────────────────────────────────────── */

const express = require("express");
const router = express.Router();
const cartService = require("../services/cartService");

/* ─── POST /cart/addProduct ──────────────────────────────
   Lägg till en produkt i varukorgen.
   Body: { userId, productId, amount }
   Enligt kravspecifikationens föreslagna route. */
router.post("/addProduct", async (req, res) => {
  try {
    const { userId, productId, amount } = req.body;

    if (!userId || !productId) {
      return res
        .status(400)
        .json({ error: "userId och productId krävs" });
    }

    const cart = await cartService.addProduct(
      userId,
      productId,
      amount || 1
    );
    res.json(cart);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* ─── GET /cart/:userId ──────────────────────────────────
   Hämta varukorgen för en given användare. */
router.get("/:userId", async (req, res) => {
  try {
    const cart = await cartService.getCart(req.params.userId);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta varukorgen" });
  }
});

/* ─── PUT /cart/row/:cartRowId ───────────────────────────
   Uppdatera antal för en specifik rad i varukorgen.
   Body: { amount } */
router.put("/row/:cartRowId", async (req, res) => {
  try {
    const { amount } = req.body;
    const cart = await cartService.updateCartRow(
      req.params.cartRowId,
      amount
    );
    if (!cart) {
      return res.status(404).json({ error: "Varukorgsraden hittades inte" });
    }
    res.json(cart);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* ─── DELETE /cart/row/:cartRowId ────────────────────────
   Ta bort en specifik rad från varukorgen. */
router.delete("/row/:cartRowId", async (req, res) => {
  try {
    const cart = await cartService.removeCartRow(req.params.cartRowId);
    if (!cart) {
      return res.status(404).json({ error: "Varukorgsraden hittades inte" });
    }
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte ta bort raden" });
  }
});

module.exports = router;
