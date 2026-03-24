/* App.jsx – Dark tech/cyberpunk-tema med neon-accenter */

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

import { AuthProvider } from "./contexts/AuthContext";
import { CartProvider } from "./contexts/CartContext";

import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";

import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import ProductForm from "./pages/ProductForm";
import LoginPage from "./pages/LoginPage";
import AdminUsers from "./pages/AdminUsers";
import CheckoutPage from "./pages/CheckoutPage";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#00e5ff",
      light: "#6effff",
      dark: "#00b2cc",
    },
    secondary: {
      main: "#ff3d71",
      light: "#ff7a9e",
      dark: "#c60048",
    },
    background: {
      default: "#0a0a0f",
      paper: "#12121a",
    },
    text: {
      primary: "#e8e8f0",
      secondary: "#8888a0",
    },
  },
  typography: {
    fontFamily: "'Outfit', sans-serif",
    h3: { fontWeight: 800 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, textTransform: "none", fontWeight: 600 },
        contained: {
          background: "linear-gradient(135deg, #00e5ff 0%, #00b2cc 100%)",
          color: "#0a0a0f",
          "&:hover": {
            background: "linear-gradient(135deg, #6effff 0%, #00e5ff 100%)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          background: "#12121a",
          border: "1px solid rgba(0,229,255,0.08)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          background: "#12121a",
          border: "1px solid rgba(0,229,255,0.08)",
        },
      },
    },
    MuiAppBar: { styleOverrides: { root: { backgroundImage: "none" } } },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <CartDrawer />
            <Routes>
              <Route path="/" element={<ProductList />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/products/new" element={<ProductForm />} />
              <Route path="/products/:id/edit" element={<ProductForm />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/admin/users" element={<AdminUsers />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Routes>
          </CartProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}
