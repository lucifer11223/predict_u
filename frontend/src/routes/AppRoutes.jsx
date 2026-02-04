import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Guess from "../pages/Guess";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminLayout from "../pages/admin/AdminLayout";
import Dashboard from "../pages/admin/Dashboard";
import AddStudent from "../pages/admin/AddStudent";
import ProtectedAdminRoute from "./ProtectedAdminRoute";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/guess" element={<Guess />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin */}
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminLayout />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="add-student" element={<AddStudent />} />
      </Route>

      <Route path="*" element={<h1>404</h1>} />
    </Routes>
  );
}
