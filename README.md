# TechShop – Webbshop för Teknikprylar

**Kurs:** GIK2XK – Design av Webbapplikationer  
**Projektarbete:** Webbshop

---

## Teknisk stack

| Lager     | Teknologi                              |
|-----------|----------------------------------------|
| Frontend  | React (Vite), Material UI, React Router, Axios |
| Backend   | Node.js, Express                       |
| Databas   | SQLite via Sequelize (ORM)             |
| Auth      | bcrypt (lösenordshash), JWT            |

---

## Installation & Start

### 1. Backend

```bash
cd backend
npm install
npm start
```

Backend startar på **http://localhost:3001**

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend startar på **http://localhost:5173**

---

## Testkonton

Vid första uppstart skapas exempeldata automatiskt (seed):

| Roll   | E-post              | Lösenord     |
|--------|---------------------|--------------|
| Admin  | admin@techshop.se   | password123  |
| Kund   | kund@example.com    | password123  |

---

## Funktionskrav (minimum) – Uppfyllda

### Som kund:
- ✅ Se en vy av flera produkter (startsidan `/`)
- ✅ Se detaljvy med bilder, info, betygslista, snittbetyg, betygsättning (`/products/:id`)
- ✅ Lägga valfritt antal produkter i varukorg
- ✅ Se varukorg med produkter, pris, antal och sammanlagt pris (Drawer-panel)

### Som admin/försäljare:
- ✅ Skapa produkter (`/products/new`)
- ✅ Ändra produkter (`/products/:id/edit`)
- ✅ Ta bort produkter (knapp på detaljsidan)

---

## Tekniska krav – Uppfyllda

- ✅ **SQL-databas:** SQLite
- ✅ **Backend:** Node.js + Express
- ✅ **ORM:** Sequelize
- ✅ **API-arkitektur:** Routes → Services → Models (hållbar separering)
- ✅ **Frontend:** React med tydlig komponentstruktur
- ✅ **UI-bibliotek:** Material UI (MUI)

---

## Utökad funktionalitet (ej krav)

- ✅ **Inloggning + React Context** – bcrypt-hashade lösenord, JWT-tokens, AuthContext
- ✅ **CRUD för användare i frontend** – Admin-sida under `/admin/users`
- ✅ **Paginering och sortering** – Produktlistan stöder sortering (namn/pris/nyaste) och paginering
- ✅ **Frontendvalidering** – Formulären validerar input innan data skickas
- ✅ **MUI Snackbar/Alert** – Bekräftelsemeddelanden vid lyckade/misslyckade åtgärder
- ✅ **MUI Rating-komponent** – För visning och inmatning av betyg
- ✅ **MUI Drawer** – Varukorg som sidopanel
- ✅ **userId i rating** – Lagrar vilken användare som gav betyget

---

## Projektstruktur

```
gik2xk-projekt/
├── .gitignore
├── README.md
├── backend/
│   ├── app.js                    # Express-server, middleware, seed-data
│   ├── package.json
│   ├── config/
│   │   └── database.js           # Sequelize + SQLite konfiguration
│   ├── models/
│   │   ├── index.js              # Relationer/associations
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   ├── CartRow.js            # Kopplingstabell (many-to-many)
│   │   └── Rating.js
│   ├── routes/
│   │   ├── productRoutes.js      # CRUD + rate
│   │   ├── userRoutes.js         # CRUD + login + getCart
│   │   └── cartRoutes.js         # addProduct, getCart, updateRow, removeRow
│   └── services/
│       ├── productService.js     # Affärslogik produkter + snittbetyg
│       ├── userService.js        # Affärslogik användare + bcrypt/JWT
│       └── cartService.js        # Affärslogik varukorg + findOrCreate
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx               # Router, MUI-tema, Providers
        ├── services/
        │   └── api.js            # Axios API-klient
        ├── contexts/
        │   ├── AuthContext.jsx    # Inloggningsstatus (React Context)
        │   └── CartContext.jsx    # Varukorgsstatus (React Context)
        ├── components/
        │   ├── Navbar.jsx        # Navigation, auth-meny, varukorgsbadge
        │   ├── ProductCard.jsx   # Kompakt produktkort
        │   └── CartDrawer.jsx    # Varukorgs-sidopanel (MUI Drawer)
        └── pages/
            ├── ProductList.jsx   # Produktgrid med paginering/sortering
            ├── ProductDetail.jsx # Detaljvy med betyg, rating, varukorg
            ├── ProductForm.jsx   # Skapa/redigera produkt
            ├── LoginPage.jsx     # Inloggning/registrering
            └── AdminUsers.jsx    # CRUD användare (admin)
```

---

## API-endpoints

### Produkter (`/products`)
| Metod  | URL                  | Beskrivning                    |
|--------|----------------------|--------------------------------|
| GET    | `/products`          | Hämta alla (med paginering)    |
| GET    | `/products/:id`      | Hämta en inkl. betyg           |
| POST   | `/products`          | Skapa ny produkt               |
| PUT    | `/products/:id`      | Uppdatera produkt              |
| DELETE | `/products/:id`      | Ta bort produkt                |
| POST   | `/products/:id/rate` | Betygsätt produkt              |

### Användare (`/users`)
| Metod  | URL                    | Beskrivning                  |
|--------|------------------------|------------------------------|
| GET    | `/users`               | Hämta alla                   |
| GET    | `/users/:id`           | Hämta en                     |
| POST   | `/users`               | Registrera                   |
| PUT    | `/users/:id`           | Uppdatera                    |
| DELETE | `/users/:id`           | Ta bort                      |
| POST   | `/users/login`         | Logga in (returnerar JWT)    |
| GET    | `/users/:id/getCart`   | Hämta användarens varukorg   |

### Varukorg (`/cart`)
| Metod  | URL                       | Beskrivning                |
|--------|---------------------------|----------------------------|
| POST   | `/cart/addProduct`        | Lägg till produkt          |
| GET    | `/cart/:userId`           | Hämta varukorg             |
| PUT    | `/cart/row/:cartRowId`    | Uppdatera antal            |
| DELETE | `/cart/row/:cartRowId`    | Ta bort rad                |
