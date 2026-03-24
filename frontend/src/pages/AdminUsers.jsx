/* pages/AdminUsers.jsx – CRUD användare (admin) */

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Box, Snackbar, Alert, Chip, CircularProgress } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { getUsers, registerUser, updateUser, deleteUser } from "../services/api";

const inputSx = { "& .MuiOutlinedInput-root": { color: "#fff", "& fieldset": { borderColor: "rgba(255,255,255,0.15)" } }, "& .MuiInputLabel-root": { color: "#8a8a9a" } };

export default function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({ first_name: "", last_name: "", email: "", password: "", role: "customer" });
  const [snackbar, setSnackbar] = useState({ open: false, message: "", severity: "success" });

  useEffect(() => { fetchUsers(); }, []);
  const fetchUsers = async () => { setLoading(true); try { setUsers(await getUsers()); } catch (e) {} finally { setLoading(false); } };

  const handleNew = () => { setEditingUser(null); setFormData({ first_name: "", last_name: "", email: "", password: "", role: "customer" }); setDialogOpen(true); };
  const handleEdit = (u) => { setEditingUser(u); setFormData({ first_name: u.first_name, last_name: u.last_name, email: u.email, password: "", role: u.role }); setDialogOpen(true); };

  const handleSave = async () => {
    try {
      if (editingUser) { const d = { ...formData }; if (!d.password) delete d.password; await updateUser(editingUser.id, d); }
      else await registerUser(formData);
      setSnackbar({ open: true, message: editingUser ? "Uppdaterad!" : "Skapad!", severity: "success" });
      setDialogOpen(false); fetchUsers();
    } catch (err) { setSnackbar({ open: true, message: err.response?.data?.error || "Fel", severity: "error" }); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Ta bort användaren?")) return;
    try { await deleteUser(id); setSnackbar({ open: true, message: "Borttagen!", severity: "success" }); fetchUsers(); }
    catch { setSnackbar({ open: true, message: "Kunde inte ta bort", severity: "error" }); }
  };

  if (loading) return <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}><CircularProgress sx={{ color: "#00d4ff" }} /></Box>;

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate("/")} sx={{ mb: 2, color: "#8a8a9a" }}>Tillbaka</Button>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: "#fff" }}>Hantera användare</Typography>
        <Button variant="contained" startIcon={<PersonAddIcon />} onClick={handleNew}>Ny användare</Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow><TableCell sx={{ color: "#8a8a9a" }}>ID</TableCell><TableCell sx={{ color: "#8a8a9a" }}>Namn</TableCell><TableCell sx={{ color: "#8a8a9a" }}>E-post</TableCell><TableCell sx={{ color: "#8a8a9a" }}>Roll</TableCell><TableCell align="right" sx={{ color: "#8a8a9a" }}>Åtgärder</TableCell></TableRow>
          </TableHead>
          <TableBody>
            {users.map((u) => (
              <TableRow key={u.id} sx={{ "&:hover": { background: "rgba(0,212,255,0.03)" } }}>
                <TableCell sx={{ color: "#fff" }}>{u.id}</TableCell>
                <TableCell sx={{ color: "#fff" }}>{u.first_name} {u.last_name}</TableCell>
                <TableCell sx={{ color: "#8a8a9a" }}>{u.email}</TableCell>
                <TableCell><Chip label={u.role === "admin" ? "Admin" : "Kund"} size="small" sx={{ background: u.role === "admin" ? "rgba(0,212,255,0.15)" : "rgba(255,255,255,0.08)", color: u.role === "admin" ? "#00d4ff" : "#8a8a9a" }} /></TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => handleEdit(u)} sx={{ color: "#00d4ff" }} size="small"><EditIcon /></IconButton>
                  <IconButton onClick={() => handleDelete(u.id)} sx={{ color: "#ff3d71" }} size="small"><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth PaperProps={{ sx: { background: "#12121a", border: "1px solid rgba(0,212,255,0.15)" } }}>
        <DialogTitle sx={{ color: "#fff" }}>{editingUser ? "Redigera" : "Ny användare"}</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1, display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField label="Förnamn" value={formData.first_name} onChange={(e) => setFormData(p => ({ ...p, first_name: e.target.value }))} fullWidth required sx={inputSx} />
            <TextField label="Efternamn" value={formData.last_name} onChange={(e) => setFormData(p => ({ ...p, last_name: e.target.value }))} fullWidth required sx={inputSx} />
            <TextField label="E-post" type="email" value={formData.email} onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))} fullWidth required sx={inputSx} />
            <TextField label={editingUser ? "Nytt lösenord (valfritt)" : "Lösenord"} type="password" value={formData.password} onChange={(e) => setFormData(p => ({ ...p, password: e.target.value }))} fullWidth required={!editingUser} sx={inputSx} />
          </Box>
        </DialogContent>
        <DialogActions><Button onClick={() => setDialogOpen(false)} sx={{ color: "#8a8a9a" }}>Avbryt</Button><Button variant="contained" onClick={handleSave}>Spara</Button></DialogActions>
      </Dialog>

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar(s => ({ ...s, open: false }))} severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Container>
  );
}
