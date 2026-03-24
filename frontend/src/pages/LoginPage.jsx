/* pages/LoginPage.jsx – Inloggning/registrering med dark tech-tema */

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Paper, Typography, TextField, Button, Box, Tabs, Tab, Snackbar, Alert, CircularProgress } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import BoltIcon from "@mui/icons-material/Bolt";
import { useAuth } from "../contexts/AuthContext";

const inputSx = { "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "rgba(255,255,255,0.15)" }, "&:hover fieldset": { borderColor: "rgba(0,212,255,0.4)" }, "&.Mui-focused fieldset": { borderColor: "#00d4ff" } }, "& .MuiInputLabel-root": { color: "#8a8a9a" } };

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [tab, setTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({ first_name: "", last_name: "", email: "", password: "" });

  const handleLogin = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await login(loginData.email, loginData.password); setSnackbar({ open: true, message: "Välkommen!", severity: "success" }); setTimeout(() => navigate("/"), 500); }
    catch (err) { setSnackbar({ open: true, message: err.response?.data?.error || "Fel inloggning", severity: "error" }); }
    finally { setLoading(false); }
  };

  const handleRegister = async (e) => {
    e.preventDefault(); setLoading(true);
    try { await register(registerData); setSnackbar({ open: true, message: "Konto skapat!", severity: "success" }); setTimeout(() => navigate("/"), 500); }
    catch (err) { setSnackbar({ open: true, message: err.response?.data?.error || "Registrering misslyckades", severity: "error" }); }
    finally { setLoading(false); }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 8 }}>
      <Paper sx={{ p: 4, position: "relative", overflow: "hidden" }}>
        {/* Glow accent */}
        <Box sx={{ position: "absolute", top: -50, right: -50, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.1) 0%, transparent 70%)" }} />

        <Box sx={{ textAlign: "center", mb: 3 }}>
          <BoltIcon sx={{ fontSize: 48, color: "#00d4ff", filter: "drop-shadow(0 0 10px rgba(0,212,255,0.5))" }} />
          <Typography variant="h4" sx={{ fontWeight: 800, color: "#fff", mt: 1 }}>TechShop</Typography>
        </Box>

        <Tabs value={tab} onChange={(e, v) => setTab(v)} centered sx={{ mb: 3, "& .MuiTab-root": { color: "#8a8a9a" }, "& .Mui-selected": { color: "#00d4ff" }, "& .MuiTabs-indicator": { backgroundColor: "#00d4ff" } }}>
          <Tab label="Logga in" />
          <Tab label="Registrera" />
        </Tabs>

        {tab === 0 && (
          <Box component="form" onSubmit={handleLogin}>
            <TextField label="E-post" type="email" value={loginData.email} onChange={(e) => setLoginData(p => ({ ...p, email: e.target.value }))} fullWidth required sx={{ mb: 2, ...inputSx }} />
            <TextField label="Lösenord" type="password" value={loginData.password} onChange={(e) => setLoginData(p => ({ ...p, password: e.target.value }))} fullWidth required sx={{ mb: 3, ...inputSx }} />
            <Button type="submit" variant="contained" fullWidth size="large" startIcon={loading ? <CircularProgress size={20} /> : <LoginIcon />} disabled={loading} sx={{ py: 1.5 }}>Logga in</Button>
            <Box sx={{ mt: 3, p: 2, background: "rgba(0,212,255,0.05)", borderRadius: 2, border: "1px solid rgba(0,212,255,0.1)" }}>
              <Typography variant="body2" sx={{ color: "#8a8a9a", mb: 0.5 }}>Testkonton:</Typography>
              <Typography variant="body2" sx={{ fontFamily: "'JetBrains Mono'", color: "#00d4ff", fontSize: "0.8rem" }}>admin@techshop.se / password123</Typography>
              <Typography variant="body2" sx={{ fontFamily: "'JetBrains Mono'", color: "#00d4ff", fontSize: "0.8rem" }}>kund@example.com / password123</Typography>
            </Box>
          </Box>
        )}

        {tab === 1 && (
          <Box component="form" onSubmit={handleRegister}>
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <TextField label="Förnamn" value={registerData.first_name} onChange={(e) => setRegisterData(p => ({ ...p, first_name: e.target.value }))} fullWidth required sx={inputSx} />
              <TextField label="Efternamn" value={registerData.last_name} onChange={(e) => setRegisterData(p => ({ ...p, last_name: e.target.value }))} fullWidth required sx={inputSx} />
            </Box>
            <TextField label="E-post" type="email" value={registerData.email} onChange={(e) => setRegisterData(p => ({ ...p, email: e.target.value }))} fullWidth required sx={{ mb: 2, ...inputSx }} />
            <TextField label="Lösenord" type="password" value={registerData.password} onChange={(e) => setRegisterData(p => ({ ...p, password: e.target.value }))} fullWidth required helperText="Minst 6 tecken" sx={{ mb: 3, ...inputSx }} />
            <Button type="submit" variant="contained" fullWidth size="large" startIcon={loading ? <CircularProgress size={20} /> : <PersonAddIcon />} disabled={loading} sx={{ py: 1.5 }}>Skapa konto</Button>
          </Box>
        )}
      </Paper>
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar(s => ({ ...s, open: false }))} severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
}
