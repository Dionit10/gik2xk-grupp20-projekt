/* services/cartService.js
   ──────────────────────────────────────────────────────────
   Service-lager för varukorgslogik.
   
   TEKNISKT KRAV: Hållbar API-arkitektur med separerade lager
   (routes → services → models). Denna service hanterar
   affärslogiken för varukorgen.
   
   Logik för att lägga till i varukorg (enligt projektspecen):
   1. Hämta (eller skapa) senaste obetalda varukorg för user
      via Sequelizes findOrCreate.
   2. Spara cartId + productId + amount i kopplingstabell cart_row.
      Om produkten redan finns i varukorgen uppdateras antalet.
   
   Hjälpfunktionen _cleanCart "städar" resultatet likt _cleanPost
   i bloggexemplet från lektionsvideorna.
   ────────────────────────────────────────────────────────── */

const { Cart, CartRow, Product, User } = require("../models");

/* ─── Hjälpfunktion: Formatera varukorgens innehåll ──────
   Likt _cleanPost – returnerar en array med produktnamn,
   pris, antal och radpris. */
function _cleanCart(cart) {
  const plain = cart.get({ plain: true });

  const items = (plain.cart_rows || []).map((row) => ({
    cartRowId: row.id,
    productId: row.product?.id,
    title: row.product?.title || "Okänd produkt",
    price: row.product?.price || 0,
    imageUrl: row.product?.imageUrl || "",
    amount: row.amount,
    rowTotal: (row.product?.price || 0) * row.amount,
  }));

  // Beräkna totalsumma för hela varukorgen
  const totalPrice = items.reduce((sum, item) => sum + item.rowTotal, 0);

  return {
    cartId: plain.id,
    payed: plain.payed,
    createdAt: plain.created_at,
    items,
    totalPrice: Math.round(totalPrice * 100) / 100,
  };
}

/* ─── Lägg till produkt i varukorg ──────────────────────
   Steg 1: findOrCreate – hitta senaste obetalda varukorg
           eller skapa en ny om ingen finns.
   Steg 2: Kolla om produkten redan finns i varukorgen.
           Om ja → uppdatera antal. Om nej → skapa ny rad. */
async function addProduct(userId, productId, amount = 1) {
  // Kontrollera att produkten existerar
  const product = await Product.findByPk(productId);
  if (!product) throw new Error("Produkten hittades inte");

  // findOrCreate: hämta senaste obetalda varukorg eller skapa ny
  const [cart] = await Cart.findOrCreate({
    where: { user_id: userId, payed: false },
    defaults: { user_id: userId, payed: false },
  });

  // Kolla om produkten redan finns i varukorgen
  const existingRow = await CartRow.findOne({
    where: { cart_id: cart.id, product_id: productId },
  });

  if (existingRow) {
    // Produkten finns redan – uppdatera antalet
    await existingRow.update({ amount: existingRow.amount + amount });
  } else {
    // Produkten finns inte – skapa ny rad i kopplingstabellen
    await CartRow.create({
      cart_id: cart.id,
      product_id: productId,
      amount,
    });
  }

  // Returnera uppdaterad varukorg
  return await getCart(userId);
}

/* ─── Hämta varukorg för användare ──────────────────────
   Hämtar senaste obetalda varukorg med alla produkter.
   Inkluderar produktinformation via include (join). */
async function getCart(userId) {
  const cart = await Cart.findOne({
    where: { user_id: userId, payed: false },
    include: [
      {
        model: CartRow,
        as: "cart_rows",
        include: [
          {
            model: Product,
            as: "product",
          },
        ],
      },
    ],
    order: [["created_at", "DESC"]],
  });

  if (!cart) {
    return { cartId: null, payed: false, items: [], totalPrice: 0 };
  }

  return _cleanCart(cart);
}

/* ─── Uppdatera antal i varukorgsrad ────────────────────*/
async function updateCartRow(cartRowId, amount) {
  const row = await CartRow.findByPk(cartRowId);
  if (!row) return null;

  if (amount <= 0) {
    await row.destroy();
  } else {
    await row.update({ amount });
  }

  // Hämta cart via cart_id för att returnera uppdaterad varukorg
  const cart = await Cart.findByPk(row.cart_id);
  return await getCart(cart.user_id);
}

/* ─── Ta bort en rad från varukorgen ────────────────────*/
async function removeCartRow(cartRowId) {
  const row = await CartRow.findByPk(cartRowId);
  if (!row) return null;

  const cart = await Cart.findByPk(row.cart_id);
  await row.destroy();

  return await getCart(cart.user_id);
}

module.exports = {
  addProduct,
  getCart,
  updateCartRow,
  removeCartRow,
};
