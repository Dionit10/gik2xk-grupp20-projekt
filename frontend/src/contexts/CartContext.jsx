import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";
import { getCart as apiGetCart, addToCart as apiAddToCart, updateCartRow as apiUpdateCartRow, removeCartRow as apiRemoveCartRow } from "../services/api";
const CartContext = createContext();
export const useCart = () => useContext(CartContext);
export function CartProvider({ children }) {
  const { user, isLoggedIn } = useAuth();
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [cartOpen, setCartOpen] = useState(false);
  const fetchCart = useCallback(async () => {
    if (!isLoggedIn || !user) return;
    try { setCart(await apiGetCart(user.id)); } catch (e) { console.error(e); }
  }, [isLoggedIn, user]);
  useEffect(() => { fetchCart(); }, [fetchCart]);
  useEffect(() => { if (!isLoggedIn) setCart({ items: [], totalPrice: 0 }); }, [isLoggedIn]);
  const addToCart = async (productId, amount = 1) => {
    if (!isLoggedIn || !user) return false;
    try { setCart(await apiAddToCart(user.id, productId, amount)); return true; } catch (e) { return false; }
  };
  const updateAmount = async (cartRowId, amount) => { try { setCart(await apiUpdateCartRow(cartRowId, amount)); } catch (e) {} };
  const removeItem = async (cartRowId) => { try { setCart(await apiRemoveCartRow(cartRowId)); } catch (e) {} };
  const clearCart = () => setCart({ items: [], totalPrice: 0 });
  const itemCount = cart.items?.reduce((s, i) => s + i.amount, 0) || 0;
  return <CartContext.Provider value={{ cart, cartOpen, setCartOpen, addToCart, updateAmount, removeItem, fetchCart, clearCart, itemCount }}>{children}</CartContext.Provider>;
}
