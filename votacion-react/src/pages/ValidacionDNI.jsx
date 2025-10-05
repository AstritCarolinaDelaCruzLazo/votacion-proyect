import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BarcodeVerification() {
  const [ok, setOk] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="container-fluid vh-100 d-flex p-0">
      <div className="col-md-6 bg-dark text-white d-flex flex-column align-items-center justify-content-center">
        <div className="text-center">
          <img src="..\public\dni.png" alt="DNI" style={{ width: 420, marginBottom: 24, background: "#ffffffff", padding: 12 }} />
          <h4 className="mb-3">Código del documento de identidad</h4>
          <button className="btn btn-secondary" onClick={() => setOk(true)}>Verify</button>
        </div>
      </div>

          {/* Derecha */}
      <div
        className="col-md-6 bg-light d-flex flex-column px-5 position-relative"
        style={{ paddingTop: "10rem" }}   // ↓ baja todo el bloque
      >
        <img src="/onpe.png" alt="ONPE"
            style={{ position: "absolute", right: 24, top: 24, width: 88 }} />

        <h1 className="fw-bold display-6 text-center mb-3">Validación del documento de identidad</h1>
        <br />

        <div className="card border-0 shadow-sm mx-auto w-100" style={{ maxWidth: 560 }}>
          <div className="card-body">
            <div className="text-uppercase text-muted small mb-6 fs-5">Instrucciones:</div>

            <ol className="ps-4 fs-6 mb-3">
              <li>1. Sostén tu DNI <strong>en vertical</strong> con el código de barras hacia la cámara.</li>
              <li>2. Alinea el código dentro del marco. Mantén una distancia de 10–15 cm hasta que las barras se vean nítidas.</li>
              <li>3. considera contar <strong>con luz uniforme</strong> evita las sombras y la contraluz.</li>
              <li>4. Quédarse quieto 5s <strong> enfocando la cámara al DNI </strong>.</li>
              <li>5. Presiona Verificar. Si el lector lo reconoce, pulsa <strong>continuar</strong>.</li><br />

            </ol>

            <hr className="my-3" />
              <p className="text-muted fst-italic mb-0">
                <p>Nota: <br />La imagen se usa solo para verificar tu identidad y no se guarda al finalizar.</p><br />
               </p>
              
          </div>
        </div>
        <br />

        <div className="mt-4 d-flex justify-content-center">
          <button className="btn btn-dark btn-lg px-4" disabled={!ok} onClick={() => navigate("/verificacion/biometrica")}>
            Continuar
          </button>
        </div>

      </div>
      
    </div>
  );
}
