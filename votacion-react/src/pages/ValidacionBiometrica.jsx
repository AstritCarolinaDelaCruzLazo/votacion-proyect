import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BiometricVerification() {
  const [ok, setOk] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="container-fluid vh-100 d-flex p-0">
      <div className="col-md-6 bg-dark text-white d-flex flex-column align-items-center justify-content-center">
        <div className="text-center">
          <img src="..\public\dactilar.png" alt="Huella" style={{ width: 420, marginBottom: 24, background: "#ffffffff", padding: 12 }} />
          <h4 className="mb-3">Validación biométrica</h4>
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

        <h1 className="fw-bold display-6 text-center mb-3">Validación Biométrica</h1>
        <br />

        <div className="card border-0 shadow-sm mx-auto w-100" style={{ maxWidth: 560 }}>
          <div className="card-body">
            <div className="text-uppercase text-muted small mb-6 fs-5">Instrucciones:</div>

            <ol className="ps-4 fs-6 mb-3">
              <li>1. Limpia la lente de la cámara y seca tu dedo pulgar</li>
              <li>2. Coloca la yema del pulgar frente a la cámara, dentro del marco</li>
              <li>3. Mantén una distancia de 5–10 cm; que la yema ocupe 60–80% del marco.</li>
              <li>4. Considera contar con buena luz frontal, sin reflejos; si brillan, inclina el dedo 5–10°.</li>
              <li>5. Quédate quieto 5 s y pulsa Verificar; luego pulsa <strong>continuar</strong>.</li><br />

            </ol>

            <hr className="my-3" />
              <p className="text-muted fst-italic mb-0">
                <p>Nota: <br />Usaremos la imagen solo para verificar tu identidad. No se almacena al finalizar.</p><br />
               </p>
              
          </div>
        </div>
        <br />

        <div className="mt-4 d-flex justify-content-center">
          <button className="btn btn-dark btn-lg px-4" disabled={!ok} onClick={() => navigate("/votacion")}>
            Continuar
          </button>
        </div>

        <div className="text-center mt-2">
  
        </div>
      </div>
    </div>
  );
}
