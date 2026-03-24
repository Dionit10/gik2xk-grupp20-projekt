/* routes/userRoutes.js
   ──────────────────────────────────────────────────────────
   API-routes för användare.
   Endpoints:
     GET    /users              – Hämta alla användare
     GET    /users/:id          – Hämta en användare
     POST   /users              – Skapa ny användare (registrera)
     PUT    /users/:id          – Uppdatera användare
     DELETE /users/:id          – Ta bort användare
     POST   /users/login        – Logga in
     GET    /users/:id/getCart   – Hämta en användares varukorg
   ────────────────────────────────────────────────────────── */

const express = require("express");
const router = express.Router();
const userService = require("../services/userService");
const cartService = require("../services/cartService");

/* ─── POST /users/login ──────────────────────────────────
   Logga in med e-post och lösenord. Returnerar JWT-token.
   OBS: Denna route måste stå FÖRE /:id-routes! */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ error: "E-post och lösenord krävs" });
    }

    const result = await userService.login(email, password);
    if (!result) {
      return res
        .status(401)
        .json({ error: "Fel e-post eller lösenord" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: "Inloggningen misslyckades" });
  }
});

/* ─── GET /users ─────────────────────────────────────────*/
router.get("/", async (req, res) => {
  try {
    const users = await userService.getAll();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta användare" });
  }
});

/* ─── GET /users/:id ─────────────────────────────────────*/
router.get("/:id", async (req, res) => {
  try {
    const user = await userService.getById(req.params.id);
    if (!user) {
      return res.status(404).json({ error: "Användaren hittades inte" });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta användaren" });
  }
});

/* ─── POST /users ────────────────────────────────────────
   Registrera ny användare. Body: { first_name, last_name, email, password } */
router.post("/", async (req, res) => {
  try {
    const user = await userService.create(req.body);
    res.status(201).json(user);
  } catch (error) {
    // Hantera unik e-post-validering
    if (error.name === "SequelizeUniqueConstraintError") {
      return res.status(400).json({ error: "E-postadressen används redan" });
    }
    res.status(400).json({ error: error.message });
  }
});

/* ─── PUT /users/:id ─────────────────────────────────────*/
router.put("/:id", async (req, res) => {
  try {
    const user = await userService.update(req.params.id, req.body);
    if (!user) {
      return res.status(404).json({ error: "Användaren hittades inte" });
    }
    res.json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* ─── DELETE /users/:id ──────────────────────────────────*/
router.delete("/:id", async (req, res) => {
  try {
    const result = await userService.remove(req.params.id);
    if (!result) {
      return res.status(404).json({ error: "Användaren hittades inte" });
    }
    res.json({ message: "Användaren har tagits bort" });
  } catch (error) {
    res.status(500).json({ error: "Kunde inte ta bort användaren" });
  }
});

/* ─── GET /users/:id/getCart ─────────────────────────────
   Hämta alla produkter i en användares senaste varukorg.
   Denna endpoint specificeras i kravspecifikationen. */
router.get("/:id/getCart", async (req, res) => {
  try {
    const cart = await cartService.getCart(req.params.id);
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: "Kunde inte hämta varukorgen" });
  }
});

module.exports = router;
