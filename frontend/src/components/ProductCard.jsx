/* components/ProductCard.jsx – Produktkort med glow-hover */

import { useNavigate } from "react-router-dom";
import { Card, CardMedia, CardContent, CardActions, Typography, Button, Rating, Box, Chip } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

export default function ProductCard({ product, onSnackbar }) {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();
  const { addToCart } = useCart();
  const avgRating = product.averageRating || 0;
  const ratingCount = product.ratings?.length || 0;

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    if (!isLoggedIn) { onSnackbar?.("Logga in för att lägga till i varukorgen", "warning"); return; }
    const success = await addToCart(product.id, 1);
    if (success) onSnackbar?.(`${product.title} tillagd i varukorgen!`, "success");
  };

  return (
    <Card
      sx={{
        height: "100%", display: "flex", flexDirection: "column", cursor: "pointer",
        transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)", position: "relative", overflow: "hidden",
        "&:hover": { transform: "translateY(-8px)", boxShadow: "0 12px 40px rgba(0,229,255,0.15)", borderColor: "rgba(0,229,255,0.3)" },
        "&::before": { content: '""', position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, transparent, #00e5ff, transparent)", opacity: 0, transition: "opacity 0.3s" },
        "&:hover::before": { opacity: 1 },
      }}
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <CardMedia component="img" height="220" image={product.imageUrl || "https://via.placeholder.com/500x300?text=Ingen+bild"} alt={product.title} sx={{ objectFit: "cover" }} />
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Typography variant="h6" noWrap sx={{ fontWeight: 700, color: "#e8e8f0" }}>{product.title}</Typography>
        <Box sx={{ display: "flex", alignItems: "center", mt: 0.5, mb: 1.5 }}>
          <Rating value={avgRating} precision={0.5} size="small" readOnly sx={{ "& .MuiRating-iconFilled": { color: "#00e5ff" } }} />
          <Typography variant="body2" sx={{ ml: 0.5, color: "#8888a0" }}>({ratingCount})</Typography>
        </Box>
        <Chip label={`${product.price?.toLocaleString("sv-SE")} kr`} sx={{ fontWeight: 800, fontSize: "1.05rem", background: "rgba(0,229,255,0.1)", color: "#00e5ff", border: "1px solid rgba(0,229,255,0.2)" }} />
      </CardContent>
      <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
        <Button variant="contained" size="small" startIcon={<AddShoppingCartIcon />} onClick={handleAddToCart} fullWidth>Lägg i varukorg</Button>
      </CardActions>
    </Card>
  );
}
