/* pages/ProductForm.jsx – Skapa/redigera produkt */

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Box, Snackbar, Alert, CircularProgress } from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { getProductById, createProduct, updateProduct } from "../services/api";

const inputSx = { "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "rgba(255,255,255,0.15)" }, "&:hover fieldset": { borderColor: "rgba(0,212,255,0.4)" }, "&.Mui-focused fieldset": { borderColor: "#00d4ff" } }, "& .MuiInputLabel-root": { color: "#8a8a9a" } };

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);
  const [formData, setFormData] = useState({ title: "", description: "", price: "", imageUrl: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => {
    if (isEditing) {
      setLoading(true);
      getProductById(id).then(p => setFormData({ title: p.title || "", description: p.description || "", price: p.price?.toString() || "", imageUrl: p.imageUrl || "" }))
        .catch(() => setSnackbar({ open: true, message: "Kunde inte hämta produkten", severity: "error" })).finally(() => setLoading(false));
    }
  }, [id, isEditing]);

  const handleChange = (e) => { const { name, value } = e.target; setFormData(p => ({ ...p, [name]: value })); if (errors[name]) setErrors(p => ({ ...p, [name]: "" })); };

  const validate = () => {
    const e = {};
    if (!formData.title.trim()) e.title = "Produktnamn krävs";
    if (!formData.price || isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) e.price = "Ange ett giltigt pris";
    setErrors(e); return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); if (!validate()) return;
    setSaving(true);
    try {
      const data = { ...formData, price: parseFloat(formData.price) };
      if (isEditing) { await updateProduct(id, data); setSnackbar({ open: true, message: "Uppdaterad!", severity: "success" }); setTimeout(() => navigate(`/products/${id}`), 1000); }
      else { const p = await createProduct(data); setSnackbar({ open: true, message: "Skapad!", severity: "success" }); setTimeout(() => navigate(`/products/${p.id}`), 1000); }
    } catch (err) { setSnackbar({ open: true, message: err.response?.data?.error || "Fel", severity: "error" }); }
    finally { setSaving(false); }
  };

  if (loading) return <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}><CircularProgress sx={{ color: "#00d4ff" }} /></Box>;

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2, color: "#8a8a9a" }}>Tillbaka</Button>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: "#fff", mb: 3 }}>{isEditing ? "Redigera produkt" : "Ny produkt"}</Typography>
        <Box component="form" onSubmit={handleSubmit}>
          <TextField name="title" label="Produktnamn" value={formData.title} onChange={handleChange} fullWidth required error={!!errors.title} helperText={errors.title} sx={{ mb: 2, ...inputSx }} />
          <TextField name="description" label="Beskrivning" value={formData.description} onChange={handleChange} fullWidth multiline rows={4} sx={{ mb: 2, ...inputSx }} />
          <TextField name="price" label="Pris (kr)" type="number" value={formData.price} onChange={handleChange} fullWidth required error={!!errors.price} helperText={errors.price} sx={{ mb: 2, ...inputSx }} />
          <TextField name="imageUrl" label="Bild-URL" value={formData.imageUrl} onChange={handleChange} fullWidth placeholder="https://..." sx={{ mb: 3, ...inputSx }} />
          {formData.imageUrl && <Box component="img" src={formData.imageUrl} alt="Preview" sx={{ width: "100%", maxHeight: 200, objectFit: "cover", borderRadius: 2, mb: 3, border: "1px solid rgba(255,255,255,0.1)" }} onError={(e) => { e.target.style.display = "none"; }} />}
          <Button type="submit" variant="contained" size="large" fullWidth startIcon={saving ? <CircularProgress size={20} /> : <SaveIcon />} disabled={saving}>
            {saving ? "Sparar..." : isEditing ? "Uppdatera" : "Skapa produkt"}
          </Button>
        </Box>
      </Paper>
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar(s => ({ ...s, open: false }))} severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
}
