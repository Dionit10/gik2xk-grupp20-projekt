/* pages/CheckoutPage.jsx – Fungerande kassasida med ordersammanfattning */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Grid, Paper, Typography, TextField, Button, Box, Divider, List, ListItem, ListItemAvatar, Avatar, ListItemText, Snackbar, Alert, Stepper, Step, StepLabel } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PaymentIcon from "@mui/icons-material/Payment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";

const inputSx = { "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "rgba(255,255,255,0.15)" }, "&:hover fieldset": { borderColor: "rgba(0,212,255,0.4)" }, "&.Mui-focused fieldset": { borderColor: "#00d4ff" } }, "& .MuiInputLabel-root": { color: "#8a8a9a" } };
const steps = ["Leveransuppgifter", "Betalning", "Bekräftelse"];

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  const [shipping, setShipping] = useState({
    firstName: user?.first_name || "",
    lastName: user?.last_name || "",
    email: user?.email || "",
    address: "",
    postalCode: "",
    city: "",
  });

  const [payment, setPayment] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",
  });

  const [orderNumber] = useState(() => Math.floor(100000 + Math.random() * 900000));

  // Om varukorgen är tom och inte i bekräftelsesteg
  if ((!cart.items || cart.items.length === 0) && activeStep < 2) {
    return (
      <Container maxWidth="sm" sx={{ py: 8, textAlign: "center" }}>
        <ShoppingCartIcon sx={{ fontSize: 80, color: "rgba(255,255,255,0.08)", mb: 2 }} />
        <Typography variant="h5" sx={{ color: "#8a8a9a", mb: 2 }}>Din varukorg är tom</Typography>
        <Button variant="contained" onClick={() => navigate("/")}>Tillbaka till produkter</Button>
      </Container>
    );
  }

  const handleShippingSubmit = () => {
    if (!shipping.address || !shipping.postalCode || !shipping.city) {
      setSnackbar({ open: true, message: "Fyll i alla leveransuppgifter", severity: "warning" });
      return;
    }
    setActiveStep(1);
  };

  const handlePaymentSubmit = () => {
    if (!payment.cardNumber || !payment.cardName || !payment.expiry || !payment.cvv) {
      setSnackbar({ open: true, message: "Fyll i alla kortuppgifter", severity: "warning" });
      return;
    }
    // Simulera betalning
    setActiveStep(2);
    clearCart();
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {activeStep < 2 && (
        <Button startIcon={<ArrowBackIcon />} onClick={() => activeStep === 0 ? navigate(-1) : setActiveStep(0)} sx={{ mb: 3, color: "#8a8a9a" }}>
          {activeStep === 0 ? "Tillbaka" : "Tillbaka till leverans"}
        </Button>
      )}

      <Typography variant="h4" sx={{ fontWeight: 800, color: "#fff", mb: 1 }}>Kassa</Typography>
      <Box sx={{ width: 60, height: 3, background: "linear-gradient(90deg, #00d4ff, transparent)", borderRadius: 2, mb: 4 }} />

      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4, "& .MuiStepLabel-label": { color: "#8a8a9a" }, "& .MuiStepLabel-label.Mui-active": { color: "#00d4ff" }, "& .MuiStepLabel-label.Mui-completed": { color: "#00d4ff" }, "& .MuiStepIcon-root.Mui-active": { color: "#00d4ff" }, "& .MuiStepIcon-root.Mui-completed": { color: "#00d4ff" } }}>
        {steps.map((label) => (<Step key={label}><StepLabel>{label}</StepLabel></Step>))}
      </Stepper>

      {/* ─── STEG 3: BEKRÄFTELSE ─── */}
      {activeStep === 2 && (
        <Box sx={{ textAlign: "center", py: 6 }}>
          <CheckCircleIcon sx={{ fontSize: 100, color: "#00d4ff", filter: "drop-shadow(0 0 20px rgba(0,212,255,0.5))", mb: 3 }} />
          <Typography variant="h3" sx={{ fontWeight: 800, color: "#fff", mb: 1 }}>Tack för din beställning!</Typography>
          <Typography variant="h6" sx={{ color: "#8a8a9a", mb: 1 }}>Ordernummer: <Box component="span" sx={{ color: "#00d4ff", fontFamily: "'JetBrains Mono'" }}>#{orderNumber}</Box></Typography>
          <Typography sx={{ color: "#8a8a9a", mb: 4, maxWidth: 500, mx: "auto" }}>
            En bekräftelse har skickats till {shipping.email}. Leverans beräknas ta 2-5 arbetsdagar.
          </Typography>
          <Button variant="contained" size="large" onClick={() => navigate("/")} sx={{ px: 5 }}>Fortsätt handla</Button>
        </Box>
      )}

      {activeStep < 2 && (
        <Grid container spacing={4}>
          {/* Vänster: Formulär */}
          <Grid item xs={12} md={7}>
            {/* ─── STEG 1: LEVERANSUPPGIFTER ─── */}
            {activeStep === 0 && (
              <Paper sx={{ p: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <LocalShippingIcon sx={{ color: "#00d4ff", mr: 1 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: "#fff" }}>Leveransuppgifter</Typography>
                </Box>
                <Grid container spacing={2}>
                  <Grid item xs={6}><TextField label="Förnamn" value={shipping.firstName} onChange={(e) => setShipping(p => ({ ...p, firstName: e.target.value }))} fullWidth required sx={inputSx} /></Grid>
                  <Grid item xs={6}><TextField label="Efternamn" value={shipping.lastName} onChange={(e) => setShipping(p => ({ ...p, lastName: e.target.value }))} fullWidth required sx={inputSx} /></Grid>
                  <Grid item xs={12}><TextField label="E-post" type="email" value={shipping.email} onChange={(e) => setShipping(p => ({ ...p, email: e.target.value }))} fullWidth required sx={inputSx} /></Grid>
                  <Grid item xs={12}><TextField label="Adress" value={shipping.address} onChange={(e) => setShipping(p => ({ ...p, address: e.target.value }))} fullWidth required placeholder="Gatuadress 123" sx={inputSx} /></Grid>
                  <Grid item xs={4}><TextField label="Postnr" value={shipping.postalCode} onChange={(e) => setShipping(p => ({ ...p, postalCode: e.target.value }))} fullWidth required placeholder="123 45" sx={inputSx} /></Grid>
                  <Grid item xs={8}><TextField label="Stad" value={shipping.city} onChange={(e) => setShipping(p => ({ ...p, city: e.target.value }))} fullWidth required sx={inputSx} /></Grid>
                </Grid>
                <Button variant="contained" size="large" fullWidth onClick={handleShippingSubmit} sx={{ mt: 3, py: 1.5 }}>Fortsätt till betalning</Button>
              </Paper>
            )}

            {/* ─── STEG 2: BETALNING ─── */}
            {activeStep === 1 && (
              <Paper sx={{ p: 4 }}>
                <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
                  <PaymentIcon sx={{ color: "#00d4ff", mr: 1 }} />
                  <Typography variant="h5" sx={{ fontWeight: 700, color: "#fff" }}>Betalning</Typography>
                </Box>
                <TextField label="Kortnummer" value={payment.cardNumber} onChange={(e) => setPayment(p => ({ ...p, cardNumber: e.target.value }))} fullWidth required placeholder="1234 5678 9012 3456" sx={{ mb: 2, ...inputSx }} />
                <TextField label="Namn på kort" value={payment.cardName} onChange={(e) => setPayment(p => ({ ...p, cardName: e.target.value }))} fullWidth required sx={{ mb: 2, ...inputSx }} />
                <Grid container spacing={2}>
                  <Grid item xs={6}><TextField label="Utgångsdatum" value={payment.expiry} onChange={(e) => setPayment(p => ({ ...p, expiry: e.target.value }))} fullWidth required placeholder="MM/ÅÅ" sx={inputSx} /></Grid>
                  <Grid item xs={6}><TextField label="CVV" value={payment.cvv} onChange={(e) => setPayment(p => ({ ...p, cvv: e.target.value }))} fullWidth required placeholder="123" sx={inputSx} /></Grid>
                </Grid>
                <Button variant="contained" size="large" fullWidth onClick={handlePaymentSubmit} sx={{ mt: 3, py: 1.5, background: "linear-gradient(135deg, #00d4ff 0%, #00ff88 100%)", "&:hover": { background: "linear-gradient(135deg, #5ce1ff 0%, #33ffaa 100%)" } }}>
                  Betala {cart.totalPrice?.toLocaleString("sv-SE")} kr
                </Button>
                <Typography variant="caption" sx={{ display: "block", textAlign: "center", mt: 2, color: "#666" }}>
                  Detta är en demo – ingen riktig betalning sker
                </Typography>
              </Paper>
            )}
          </Grid>

          {/* Höger: Ordersammanfattning */}
          <Grid item xs={12} md={5}>
            <Paper sx={{ p: 3, position: "sticky", top: 80 }}>
              <Typography variant="h6" sx={{ fontWeight: 700, color: "#fff", mb: 2 }}>Ordersammanfattning</Typography>
              <List dense>
                {cart.items?.map((item) => (
                  <ListItem key={item.cartRowId} sx={{ px: 0 }}>
                    <ListItemAvatar><Avatar variant="rounded" src={item.imageUrl} sx={{ width: 48, height: 48, borderRadius: 1.5 }} /></ListItemAvatar>
                    <ListItemText
                      primary={<Typography variant="body2" sx={{ color: "#fff", fontWeight: 600 }}>{item.title}</Typography>}
                      secondary={<Typography variant="caption" sx={{ color: "#8a8a9a" }}>{item.amount}x {item.price?.toLocaleString("sv-SE")} kr</Typography>} />
                    <Typography variant="body2" sx={{ fontWeight: 700, color: "#00d4ff", fontFamily: "'JetBrains Mono'" }}>{item.rowTotal?.toLocaleString("sv-SE")} kr</Typography>
                  </ListItem>
                ))}
              </List>
              <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.08)" }} />
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography sx={{ color: "#8a8a9a" }}>Frakt</Typography>
                <Typography sx={{ color: "#00d4ff", fontWeight: 600 }}>Gratis</Typography>
              </Box>
              <Divider sx={{ my: 2, borderColor: "rgba(255,255,255,0.08)" }} />
              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h6" sx={{ fontWeight: 800, color: "#fff" }}>Totalt</Typography>
                <Typography variant="h6" sx={{ fontWeight: 800, color: "#00d4ff", fontFamily: "'JetBrains Mono'" }}>{cart.totalPrice?.toLocaleString("sv-SE")} kr</Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      )}

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar(s => ({ ...s, open: false }))} severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
}
