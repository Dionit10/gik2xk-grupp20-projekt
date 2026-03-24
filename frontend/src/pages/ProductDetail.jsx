/* pages/ProductDetail.jsx – Detaljvy med dark tech-tema */

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Grid, Typography, Box, Button, Rating, Divider, Paper, TextField, CircularProgress, Snackbar, Alert, List, ListItem, ListItemText } from "@mui/material";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import StarIcon from "@mui/icons-material/Star";
import { getProductById, rateProduct, deleteProduct } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isLoggedIn } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState(1);
  const [newRating, setNewRating] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => {
    setLoading(true);
    getProductById(id).then(setProduct).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isLoggedIn) { setSnackbar({ open: true, message: "Logga in för att handla", severity: "warning" }); return; }
    if (await addToCart(product.id, amount)) setSnackbar({ open: true, message: `${amount}x ${product.title} tillagd!`, severity: "success" });
  };

  const handleRate = async () => {
    if (!newRating) return;
    try {
      setProduct(await rateProduct(product.id, newRating, user?.id || null));
      setNewRating(0);
      setSnackbar({ open: true, message: "Tack för ditt betyg!", severity: "success" });
    } catch { setSnackbar({ open: true, message: "Kunde inte spara betyget", severity: "error" }); }
  };

  const handleDelete = async () => {
    if (!window.confirm("Ta bort produkten?")) return;
    try { await deleteProduct(product.id); setSnackbar({ open: true, message: "Borttagen!", severity: "success" }); setTimeout(() => navigate("/"), 1000); }
    catch { setSnackbar({ open: true, message: "Fel vid borttagning", severity: "error" }); }
  };

  if (loading) return <Box sx={{ display: "flex", justifyContent: "center", py: 12 }}><CircularProgress sx={{ color: "#00d4ff" }} /></Box>;
  if (!product) return <Container sx={{ py: 8, textAlign: "center" }}><Typography variant="h5" sx={{ color: "#8a8a9a" }}>Produkten hittades inte</Typography></Container>;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/")} sx={{ mb: 3, color: "#8a8a9a", "&:hover": { color: "#00d4ff" } }}>Tillbaka</Button>

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Box sx={{ position: "relative", borderRadius: 3, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)" }}>
            <Box component="img" src={product.imageUrl || "https://via.placeholder.com/600x400"} alt={product.title}
              sx={{ width: "100%", maxHeight: 500, objectFit: "cover", display: "block" }} />
            <Box sx={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(transparent, rgba(10,10,15,0.8))" }} />
          </Box>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#fff", mb: 1 }}>{product.title}</Typography>
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Rating value={product.averageRating || 0} precision={0.5} readOnly size="large" sx={{ "& .MuiRating-iconFilled": { color: "#00d4ff" } }} />
            <Typography sx={{ ml: 1, color: "#8a8a9a" }}>{product.averageRating || 0}/5 ({product.ratings?.length || 0} betyg)</Typography>
          </Box>
          <Typography variant="h3" sx={{ fontWeight: 900, color: "#00d4ff", fontFamily: "'JetBrains Mono'", mb: 2 }}>{product.price?.toLocaleString("sv-SE")} kr</Typography>
          <Typography sx={{ color: "#8a8a9a", mb: 3, lineHeight: 1.7 }}>{product.description}</Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 3 }}>
            <TextField type="number" label="Antal" value={amount} onChange={(e) => setAmount(Math.max(1, parseInt(e.target.value) || 1))}
              InputProps={{ inputProps: { min: 1 } }} size="small" sx={{ width: 100, "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "rgba(255,255,255,0.2)" } } }} />
            <Button variant="contained" size="large" startIcon={<AddShoppingCartIcon />} onClick={handleAddToCart} sx={{ px: 4 }}>Lägg i varukorg</Button>
          </Box>

          {isLoggedIn && (
            <Box sx={{ display: "flex", gap: 1 }}>
              <Button variant="outlined" startIcon={<EditIcon />} onClick={() => navigate(`/products/${product.id}/edit`)} sx={{ borderColor: "rgba(0,212,255,0.3)", color: "#00d4ff" }}>Redigera</Button>
              <Button variant="outlined" startIcon={<DeleteIcon />} onClick={handleDelete} sx={{ borderColor: "rgba(255,61,113,0.3)", color: "#ff3d71" }}>Ta bort</Button>
            </Box>
          )}
        </Grid>
      </Grid>

      <Divider sx={{ my: 5, borderColor: "rgba(255,255,255,0.06)" }} />

      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff", mb: 2 }}>Betygsätt</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Rating value={newRating} onChange={(e, v) => setNewRating(v)} size="large" sx={{ "& .MuiRating-iconFilled": { color: "#00d4ff" } }} />
              <Button variant="contained" onClick={handleRate} disabled={!newRating}>Skicka</Button>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff", mb: 2 }}>Alla betyg ({product.ratings?.length || 0})</Typography>
            {product.ratings?.length > 0 ? (
              <List dense>
                {product.ratings.map((r) => (
                  <ListItem key={r.id} sx={{ px: 0 }}>
                    <StarIcon sx={{ color: "#00d4ff", mr: 1, fontSize: 20 }} />
                    <ListItemText
                      primary={<Box sx={{ display: "flex", alignItems: "center" }}><Rating value={r.rating} size="small" readOnly sx={{ "& .MuiRating-iconFilled": { color: "#00d4ff" } }} /><Typography variant="body2" sx={{ ml: 1, color: "#8a8a9a" }}>{r.rating}/5</Typography></Box>}
                      secondary={<Typography variant="caption" sx={{ color: "#666" }}>{r.user ? `${r.user.first_name} ${r.user.last_name}` : "Anonym"}</Typography>} />
                  </ListItem>
                ))}
              </List>
            ) : <Typography sx={{ color: "#8a8a9a" }}>Inga betyg ännu</Typography>}
          </Paper>
        </Grid>
      </Grid>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar(s => ({ ...s, open: false }))} severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
}
