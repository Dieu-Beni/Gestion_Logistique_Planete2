import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Materiels from "./pages/admin/Materiels";
import Campus from "./pages/admin/Campus"; 
import Transferts from "./pages/admin/Transfert";
import Users from "./pages/admin/Users";
import Categories from "./pages/admin/Categories";
import Reclamations from "./pages/admin/Reclamations";
import Profil from "./pages/Auth/Profil";
import Layout from "./components/layout/Layout";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import UserLayout from "./components/userLayout/UserLayout";
import UserDashboard from "./pages/Dashboard/UserDashboard";
import UserMateriels from "./pages/user/UserMateriels";
import UserTransfert from "./pages/user/UserTransfert";
import UserReclamations from "./pages/user/UserReclamations";
import UserDemandes from "./pages/user/UserDemande";
import Demandes from "./pages/admin/Demande";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <BrowserRouter>
      {/* ✅ Le toaster global pour toutes les notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#333",
            color: "#fff",
            borderRadius: "8px",
          },
        }}
      />
      <Routes>
        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        {/* Routes protégées */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/materiels" element={<Materiels />} />
            <Route path="/campus" element={<Campus />} />
            <Route path="/transferts" element={<Transferts />} />
            <Route path="/users" element={<Users />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/reclamations" element={<Reclamations />} />
            <Route path="/demandes" element={<Demandes />} />
            <Route path="/profil" element={<Profil />} />
          </Route>
          <Route element={<UserLayout />}>
            <Route path="/user-profil" element={<Profil />} />
            <Route path="/user-dashboard" element={<UserDashboard />} />
            <Route path="/user-materiels" element={<UserMateriels />} />
            <Route path="/user-transferts" element={<UserTransfert />} />
            <Route path="/user-reclamations" element={<UserReclamations />} />
            <Route path="/user-demandes" element={<UserDemandes />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
