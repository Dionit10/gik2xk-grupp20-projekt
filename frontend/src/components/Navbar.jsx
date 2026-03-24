/* components/Navbar.jsx – Glassmorphism navbar med neon accenter */

import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, IconButton, Badge, Box, Menu, MenuItem, Divider } from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
import BoltIcon from "@mui/icons-material/Bolt";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const { itemCount, setCartOpen } = useCart();
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "rgba(10, 10, 15, 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0, 212, 255, 0.15)",
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.5)",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, md: 4 } }}>
        <Box
          sx={{ display: "flex", alignItems: "center", cursor: "pointer", gap: 1 }}
          onClick={() => navigate("/")}
        >
          <BoltIcon sx={{ fontSize: 32, color: "#00d4ff", filter: "drop-shadow(0 0 8px rgba(0,212,255,0.6))" }} />
          <Typography variant="h5" sx={{ fontWeight: 800, background: "linear-gradient(135deg, #00d4ff, #fff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.02em" }}>
            TechShop
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <Button color="inherit" component={RouterLink} to="/" sx={{ color: "#8a8a9a", "&:hover": { color: "#00d4ff" } }}>
            Produkter
          </Button>

          {isLoggedIn && (
            <Button color="inherit" component={RouterLink} to="/products/new" startIcon={<AddCircleOutlineIcon />} sx={{ color: "#8a8a9a", "&:hover": { color: "#00d4ff" } }}>
              Ny produkt
            </Button>
          )}

          {isLoggedIn && (
            <IconButton onClick={() => setCartOpen(true)} sx={{ color: "#8a8a9a", "&:hover": { color: "#00d4ff" } }}>
              <Badge badgeContent={itemCount} sx={{ "& .MuiBadge-badge": { background: "linear-gradient(135deg, #ff3d71, #ff6b9a)", color: "#fff" } }}>
                <ShoppingCartIcon />
              </Badge>
            </IconButton>
          )}

          {isLoggedIn ? (
            <>
              <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ color: "#8a8a9a", "&:hover": { color: "#00d4ff" } }}>
                <PersonIcon />
              </IconButton>
              <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={() => setAnchorEl(null)} PaperProps={{ sx: { background: "#1a1a2e", border: "1px solid rgba(0,212,255,0.2)" } }}>
                <MenuItem disabled><Typography variant="body2" sx={{ color: "#fff" }}>{user?.first_name} {user?.last_name}</Typography></MenuItem>
                <MenuItem disabled><Typography variant="caption" sx={{ color: "#8a8a9a" }}>{user?.email}</Typography></MenuItem>
                <Divider sx={{ borderColor: "rgba(255,255,255,0.1)" }} />
                {isAdmin && <MenuItem onClick={() => { setAnchorEl(null); navigate("/admin/users"); }}>Hantera användare</MenuItem>}
                <MenuItem onClick={() => { logout(); setAnchorEl(null); navigate("/"); }}>Logga ut</MenuItem>
              </Menu>
            </>
          ) : (
            <Button component={RouterLink} to="/login" startIcon={<PersonIcon />} sx={{ color: "#00d4ff", border: "1px solid rgba(0,212,255,0.3)", "&:hover": { border: "1px solid #00d4ff", background: "rgba(0,212,255,0.1)" } }}>
              Logga in
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
