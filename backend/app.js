/* app.js
   ──────────────────────────────────────────────────────────
   Huvudfil för backend-servern.
   
   TEKNISKA KRAV SOM UPPFYLLS HÄR:
   ─ Backend skriven i Node.js med Express (krav)
   ─ CORS konfigurerat för frontend-kommunikation
   ─ Hållbar API-arkitektur: routes → services → models
   ─ Databasen synkas via Sequelize ORM (krav)
   ─ SQLite som SQL-databas (krav)
   ────────────────────────────────────────────────────────── */

const express = require("express");
const cors = require("cors");
const { sequelize, User, Product, Rating, Cart, CartRow } = require("./models");

// Importera routes – varje resurs har sin egen route-fil (hållbar arkitektur)
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
const PORT = 3001;

// ── Middleware ───────────────────────────────────────────
// Tillåt CORS från React-frontenden (port 5173 för Vite)
app.use(cors());
// Parsa JSON-body i inkommande förfrågningar
app.use(express.json());

// ── API Routes ──────────────────────────────────────────
// Koppla routes till respektive bas-URL
app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/cart", cartRoutes);

// ── Grundroute ──────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({ message: "TechShop API körs! 🔌" });
});

/* ─── Seed-funktion: Skapa exempeldata ───────────────────
   Körs vid uppstart om databasen är tom. Skapar användare,
   produkter och betyg för att demonstrera funktionaliteten. */
async function seedDatabase() {
  const bcrypt = require("bcrypt");

  // Kolla om det redan finns data
  const userCount = await User.count();
  if (userCount > 0) return;

  console.log("🌱 Skapar exempeldata...");

  // Skapa användare
  const hashedPassword = await bcrypt.hash("password123", 10);

  const admin = await User.create({
    first_name: "Admin",
    last_name: "Techsson",
    email: "admin@techshop.se",
    password: hashedPassword,
    role: "admin",
  });

  const customer = await User.create({
    first_name: "Kund",
    last_name: "Andersson",
    email: "kund@example.com",
    password: hashedPassword,
    role: "customer",
  });

  // Skapa teknikprodukter
  const products = await Product.bulkCreate([
    {
      title: "Sony WH-1000XM5",
      description:
        "Premiumhörlurar med branschledande brusreducering, exceptionell ljudkvalitet och upp till 30 timmars batteritid. Perfekta för pendling och kontor.",
      price: 3490,
      imageUrl:
        "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500",
    },
    {
      title: 'Samsung Galaxy Tab S9 11"',
      description:
        "Kraftfull surfplatta med AMOLED-skärm, Snapdragon 8 Gen 2, S Pen och IP68-certifiering. Idealisk för kreativt arbete och underhållning.",
      price: 8990,
      imageUrl:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
    },
    {
      title: "Logitech MX Master 3S",
      description:
        "Ergonomisk trådlös mus med elektromagnetisk scrollhjul, 8K DPI-sensor och USB-C-laddning. Fungerar på alla ytor, inklusive glas.",
      price: 999,
      imageUrl:
        "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500",
    },
    {
      title: "Raspberry Pi 5 (8GB)",
      description:
        "Senaste versionen av den populära enkortsdatorn med 2.4GHz quad-core Arm Cortex-A76, dubbla 4K-utgångar och PCIe 2.0. Perfekt för projekt och prototyper.",
      price: 899,
      imageUrl:
        "https://images.unsplash.com/photo-1629292048584-4f004108f400?w=500",
    },
    {
      title: "Apple AirPods Pro 2",
      description:
        "Trådlösa in-ear-hörlurar med adaptiv brusreducering, personlig rumsligt ljud och MagSafe-laddfodral. H2-chip för överlägsen ljudupplevelse.",
      price: 2999,
      imageUrl:
        "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=500",
    },
    {
      title: "Keychron Q1 Pro",
      description:
        "Mekaniskt tangentbord med 75%-layout, hot-swappable switches, aluminium-chassi och Bluetooth 5.1. Fullt programmerbart via VIA.",
      price: 1890,
      imageUrl:
        "https://images.unsplash.com/photo-1601445638532-3c6f6c3aa1d6?w=500",
    },
    {
      title: 'LG UltraGear 27" 4K 144Hz',
      description:
        "Gaming-monitor med Nano IPS-panel, 1ms svarstid, HDR600 och NVIDIA G-Sync-kompatibilitet. Fantastisk för både gaming och produktivitet.",
      price: 5490,
      imageUrl:
        "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500",
    },
    {
      title: "Anker PowerCore 26800mAh",
      description:
        "Kraftfull powerbank med tre USB-portar och snabbladdning. Kapacitet att ladda de flesta smartphones 6+ gånger. Kompakt och pålitlig.",
      price: 599,
      imageUrl:
        "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500",
    },
    {
      title: "Steam Deck OLED 1TB",
      description:
        "Handhållen speldator med 7.4\" HDR OLED-skärm, Wi-Fi 6E och 1TB SSD. Kör ditt hela Steam-bibliotek var du än är.",
      price: 6499,
      imageUrl:
        "https://images.unsplash.com/photo-1640955014216-75201056c829?w=500",
    },
    {
      title: "TP-Link Deco XE75 (3-pack)",
      description:
        "Mesh Wi-Fi 6E-system som täcker upp till 600 m². Trippelband med dedikerat 6GHz-backhaul för maximala hastigheter i hela hemmet.",
      price: 3299,
      imageUrl:
        "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=500",
    },
    {
      title: "WD Black SN850X 2TB NVMe",
      description:
        "Intern SSD med PCIe Gen4-hastigheter upp till 7300 MB/s. Optimerad för gaming och tunga arbetsbelastningar med värmehanteringsetikett.",
      price: 1599,
      imageUrl:
        "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500",
    },
    {
      title: "Elgato Stream Deck MK.2",
      description:
        "15 anpassningsbara LCD-knappar för streaming, produktivitet och smarta hem-kontroll. Plug-and-play med tusentals integrationer.",
      price: 1490,
      imageUrl:
        "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=500",
    },
  ]);

  // Skapa betyg på produkterna
  const ratingData = [
    { rating: 5, product_id: products[0].id, user_id: customer.id },
    { rating: 4, product_id: products[0].id, user_id: admin.id },
    { rating: 5, product_id: products[1].id, user_id: customer.id },
    { rating: 4, product_id: products[2].id, user_id: customer.id },
    { rating: 5, product_id: products[2].id, user_id: admin.id },
    { rating: 3, product_id: products[3].id, user_id: customer.id },
    { rating: 4, product_id: products[4].id, user_id: admin.id },
    { rating: 5, product_id: products[5].id, user_id: customer.id },
    { rating: 4, product_id: products[6].id, user_id: customer.id },
    { rating: 5, product_id: products[7].id, user_id: admin.id },
    { rating: 3, product_id: products[8].id, user_id: customer.id },
    { rating: 4, product_id: products[9].id, user_id: admin.id },
  ];

  await Rating.bulkCreate(ratingData);

  console.log("✅ Exempeldata skapad!");
  console.log("   Admin-konto: admin@techshop.se / password123");
  console.log("   Kund-konto:  kund@example.com / password123");
}

// ── Starta servern ──────────────────────────────────────
// Synka databasen (skapa tabeller) och starta Express
sequelize
  .sync()
  .then(async () => {
    console.log("📦 Databas synkroniserad");
    await seedDatabase();
    app.listen(PORT, () => {
      console.log(`🚀 Backend körs på http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("❌ Databasfel:", error);
  });
