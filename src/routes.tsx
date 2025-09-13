// routes.tsx
import { Routes, Route } from "react-router-dom";
import Login from "./Auth/login-form";
import CreateAccount from "./Auth/create-account";
import Dashboard from "./Page/dashboard";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/createAccount" element={<CreateAccount />} />
      <Route path="/dashboard" element={<Dashboard />} />

      {/* Ruta por defecto si no existe */}
      <Route path="*" element={<h1>404 - Página no encontrada</h1>} />
    </Routes>
  );
}
