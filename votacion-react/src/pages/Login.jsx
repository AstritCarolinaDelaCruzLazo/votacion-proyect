import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {
  const [dni, setDni] = useState("");
  const [pwd, setPwd] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = () => {
    if (!dni || !pwd) return alert("Ingrese DNI y contraseña.");
    login();
    navigate("/verificacion/rostro");
  };

  return (
    <div className="container-fluid vh-100 d-flex" style={{ backgroundColor: "#f4f4f4" }}>
      {/* Izquierda */}
      <div className="col-md-6 bg-dark text-white d-flex flex-column justify-content-center align-items-center">
        <div
          className="d-flex align-items-center justify-content-center shadow-sm"
          style={{ width: 280, height: 280, borderRadius: 8, backgroundColor: "#e5e7eb" }}
        >
          <img src="/onpe.png" alt="ONPE" style={{ width: 200 }} />
        </div>
        <h2 className="mt-4 fw-bold">Bienvenido</h2>
        <p className="mb-0">ONPE</p>
      </div>

      {/* Derecha */}
      <div className="col-md-6 d-flex flex-column justify-content-center align-items-center px-5">
        <h1 className="display-5 fw-bold text-center mb-5">Iniciar sesión</h1>

        <div className="w-100" style={{ maxWidth: 420 }}>
          <input
            className="form-control mb-3"
            placeholder="DNI"
            value={dni}
            onChange={(e) => setDni(e.target.value)}
          />
          <input
            type="password"
            className="form-control mb-3"
            placeholder="Contraseña"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
          />
          <button type="button" className="btn btn-dark w-100" onClick={handleLogin}>
            Continuar
          </button>
          <button
            type="button"
            className="btn btn-link w-100 mt-2"
            onClick={() => navigate("/registro")}
          >
            Registrarse
          </button>
        </div>
      </div>
    </div>
  );
}
