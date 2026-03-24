/* pages/ProductList.jsx – Produktlista med video-hero bakgrund */

import { useState, useEffect } from "react";
import { Container, Grid, Typography, Box, Pagination, FormControl, InputLabel, Select, MenuItem, CircularProgress, Snackbar, Alert, Button } from "@mui/material";
import BoltIcon from "@mui/icons-material/Bolt";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../services/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [sortField, setSortField] = useState("created_at");
  const [sortOrder, setSortOrder] = useState("DESC");
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => { fetchProducts(); }, [currentPage, sortField, sortOrder]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await getProducts(currentPage, 12, sortField, sortOrder);
      setProducts(data.products);
      setTotalPages(data.totalPages);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  return (
    <Box>
      {/* ─── HERO SECTION MED VIDEO-BAKGRUND ─── */}
      <Box sx={{ position: "relative", height: { xs: 350, md: 500 }, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {/* Video bakgrund – elektronik/tech-tema */}
        <Box
          component="video"
          autoPlay muted loop playsInline
          sx={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.4 }}
        >
          <source src="https://cdn.coverr.co/videos/coverr-typing-on-a-laptop-2543/1080p.mp4" type="video/mp4" />
        </Box>

        {/* Gradient overlay */}
        <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "linear-gradient(180deg, rgba(10,10,15,0.3) 0%, rgba(10,10,15,0.7) 60%, #0a0a0f 100%)" }} />

        {/* Glow effekt */}
        <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)", filter: "blur(40px)" }} />

        {/* Hero-text */}
        <Box sx={{ position: "relative", zIndex: 1, textAlign: "center", px: 3 }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
            <BoltIcon sx={{ fontSize: { xs: 40, md: 56 }, color: "#00d4ff", filter: "drop-shadow(0 0 12px rgba(0,212,255,0.8))", mr: 1 }} />
            <Typography variant="h2" sx={{ fontWeight: 900, fontSize: { xs: "2.5rem", md: "4rem" }, background: "linear-gradient(135deg, #ffffff 0%, #00d4ff 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>
              TechShop
            </Typography>
          </Box>
          <Typography variant="h5" sx={{ color: "#8a8a9a", fontWeight: 300, maxWidth: 600, mx: "auto", mb: 3, fontSize: { xs: "1rem", md: "1.3rem" } }}>
            Upptäck de senaste teknikprylarna — hörlurar, tangentbord, monitorer och mycket mer
          </Typography>
          <Button variant="contained" size="large" href="#products" sx={{ px: 4, py: 1.5 }}>
            Utforska produkter
          </Button>
        </Box>
      </Box>

      {/* ─── PRODUKTSEKTION ─── */}
      <Container maxWidth="lg" sx={{ py: 6 }} id="products">
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4, flexWrap: "wrap", gap: 2 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: "#fff" }}>Alla produkter</Typography>
            <Box sx={{ width: 60, height: 3, background: "linear-gradient(90deg, #00d4ff, transparent)", borderRadius: 2, mt: 1 }} />
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <FormControl size="small" sx={{ minWidth: 150, "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "rgba(255,255,255,0.15)" } } }}>
              <InputLabel sx={{ color: "#8a8a9a" }}>Sortera efter</InputLabel>
              <Select value={sortField} label="Sortera efter" onChange={(e) => { setSortField(e.target.value); setCurrentPage(1); }}>
                <MenuItem value="created_at">Nyaste</MenuItem>
                <MenuItem value="title">Namn</MenuItem>
                <MenuItem value="price">Pris</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 130, "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "rgba(255,255,255,0.15)" } } }}>
              <InputLabel sx={{ color: "#8a8a9a" }}>Ordning</InputLabel>
              <Select value={sortOrder} label="Ordning" onChange={(e) => { setSortOrder(e.target.value); setCurrentPage(1); }}>
                <MenuItem value="ASC">Stigande</MenuItem>
                <MenuItem value="DESC">Fallande</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
            <CircularProgress sx={{ color: "#00d4ff" }} size={48} />
          </Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {products.map((product) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                  <ProductCard product={product} onSnackbar={(m, s) => setSnackbar({ open: true, message: m, severity: s })} />
                </Grid>
              ))}
            </Grid>
            {products.length === 0 && (
              <Box sx={{ textAlign: "center", py: 8 }}>
                <Typography variant="h6" sx={{ color: "#8a8a9a" }}>Inga produkter hittades</Typography>
              </Box>
            )}
            {totalPages > 1 && (
              <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                <Pagination count={totalPages} page={currentPage} onChange={(e, p) => setCurrentPage(p)} sx={{ "& .MuiPaginationItem-root": { color: "#8a8a9a", "&.Mui-selected": { background: "#00d4ff", color: "#000" } } }} size="large" />
              </Box>
            )}
          </>
        )}
      </Container>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar(s => ({ ...s, open: false }))} severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
}
