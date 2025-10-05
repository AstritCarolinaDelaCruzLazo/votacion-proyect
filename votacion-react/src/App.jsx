import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import VerificationSelection from "./pages/VerificationSelection";
import ValidacionDNI from "./pages/ValidacionDNI";
import ValidacionBiometrica from "./pages/ValidacionBiometrica";
import ValidacionFacial from "./pages/ValidacionFacial";
import Votacion from "./pages/votacion";
import Confirmacion from "./pages/confirmation";
import Reportes from "./pages/reportes";
import ProtectedRoute from "./auth/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/registro" element={<Register />} />
      <Route path="/verificacion" element={<VerificationSelection />} />
      <Route path="/verificacion/dni" element={<ValidacionDNI />} />
      <Route path="/verificacion/biometrica" element={<ValidacionBiometrica />} />
      <Route path="/verificacion/rostro" element={<ValidacionFacial />} />
      <Route path="/votacion" element={<ProtectedRoute><Votacion /></ProtectedRoute>} />
      <Route path="/confirmacion" element={<ProtectedRoute><Confirmacion /></ProtectedRoute>} />
      <Route path="/reportes" element={<ProtectedRoute><Reportes /></ProtectedRoute>} />
    </Routes>
  );
}
