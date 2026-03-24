import { useNavigate } from "react-router-dom";
import { Drawer, Box, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, IconButton, Divider, Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";
import { useCart } from "../contexts/CartContext";

export default function CartDrawer() {
  const navigate = useNavigate();
  const { cart, cartOpen, setCartOpen, updateAmount, removeItem } = useCart();

  const handleCheckout = () => { setCartOpen(false); navigate("/checkout"); };

  return (
    <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}
      PaperProps={{ sx: { width: { xs: "100%", sm: 420 }, background: "linear-gradient(180deg, #0a0a0f 0%, #12121a 100%)", borderLeft: "1px solid rgba(0,212,255,0.15)" } }}>
      <Box sx={{ p: 3, height: "100%", display: "flex", flexDirection: "column" }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <ShoppingCartIcon sx={{ mr: 1, color: "#00d4ff" }} />
          <Typography variant="h5" sx={{ fontWeight: 800, color: "#fff" }}>Varukorg</Typography>
        </Box>
        <Divider sx={{ mb: 2, borderColor: "rgba(255,255,255,0.08)" }} />

        {(!cart.items || cart.items.length === 0) ? (
          <Box sx={{ textAlign: "center", py: 8, flexGrow: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
            <ShoppingCartIcon sx={{ fontSize: 80, color: "rgba(255,255,255,0.08)", mb: 2 }} />
            <Typography sx={{ color: "#8a8a9a" }}>Din varukorg är tom</Typography>
            <Button onClick={() => { setCartOpen(false); navigate("/"); }} sx={{ mt: 2, color: "#00d4ff" }}>Bläddra produkter</Button>
          </Box>
        ) : (
          <>
            <List sx={{ flexGrow: 1, overflow: "auto" }}>
              {cart.items.map((item) => (
                <ListItem key={item.cartRowId} sx={{ alignItems: "flex-start", borderRadius: 2, mb: 1, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  secondaryAction={<IconButton edge="end" onClick={() => removeItem(item.cartRowId)} sx={{ color: "#ff3d71" }}><DeleteIcon /></IconButton>}>
                  <ListItemAvatar><Avatar variant="rounded" src={item.imageUrl} alt={item.title} sx={{ width: 56, height: 56, mr: 1, borderRadius: 2 }} /></ListItemAvatar>
                  <ListItemText
                    primary={<Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#fff" }}>{item.title}</Typography>}
                    secondary={
                      <Box>
                        <Typography variant="body2" sx={{ color: "#8a8a9a" }}>{item.price?.toLocaleString("sv-SE")} kr/st</Typography>
                        <Box sx={{ display: "flex", alignItems: "center", mt: 0.5 }}>
                          <IconButton size="small" onClick={() => updateAmount(item.cartRowId, item.amount - 1)} sx={{ color: "#00d4ff" }}><RemoveIcon fontSize="small" /></IconButton>
                          <Typography sx={{ mx: 1, fontWeight: 700, color: "#fff", fontFamily: "'JetBrains Mono'" }}>{item.amount}</Typography>
                          <IconButton size="small" onClick={() => updateAmount(item.cartRowId, item.amount + 1)} sx={{ color: "#00d4ff" }}><AddIcon fontSize="small" /></IconButton>
                        </Box>
                        <Typography variant="body2" sx={{ fontWeight: 800, color: "#00d4ff", fontFamily: "'JetBrains Mono'" }}>{item.rowTotal?.toLocaleString("sv-SE")} kr</Typography>
                      </Box>
                    } />
                </ListItem>
              ))}
            </List>
            <Box sx={{ mt: 2 }}>
              <Divider sx={{ mb: 2, borderColor: "rgba(255,255,255,0.08)" }} />
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff" }}>Totalt:</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: "#00d4ff", fontFamily: "'JetBrains Mono'" }}>{cart.totalPrice?.toLocaleString("sv-SE")} kr</Typography>
              </Box>
              <Button variant="contained" fullWidth size="large" startIcon={<ShoppingCartCheckoutIcon />} onClick={handleCheckout} sx={{ py: 1.5, fontSize: "1rem" }}>
                Till kassan
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Drawer>
  );
}
