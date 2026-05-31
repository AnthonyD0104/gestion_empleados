"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [errores, setErrores] = useState({});

  const validar = () => {
    let nuevosErrores = {};
    if (!correo.trim()) {
      nuevosErrores.correo = "Debe ingresar el correo";
    }
    if (!clave.trim()) {
      nuevosErrores.clave = "Debe ingresar la contraseña";
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const ingresar = async () => {
    if (!validar()) return;

    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          correo,
          clave,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrores({
          general: data.error,
        });
        return;
      }

      localStorage.setItem(
        "usuario",
        JSON.stringify({
          id: data.id_usuario || data.usu_id,
          correo: data.correo || data.usu_correo,
          nombre: data.nombre || data.usu_nombre,
        })
      );

      router.push("/empleados");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="login-page-wrapper">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div className="card shadow-lg border-0 fade-in" style={{ borderRadius: "20px" }}>
              <div className="card-body p-4 p-sm-5 text-center">
                
                {/* Logo & Header */}
                <div className="mb-4">
                  <div className="d-inline-flex align-items-center justify-content-center bg-indigo-50 text-indigo-600 rounded-circle mb-3" style={{ width: "64px", height: "64px" }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </div>
                  <h3 className="fw-bold text-slate-900 mb-1">Iniciar Sesión</h3>
                  <p className="text-muted small">Portal de Administración de Personal</p>
                </div>

                {/* General Error Alert */}
                {errores.general && (
                  <div className="alert alert-danger py-2 px-3 mb-4 rounded-3 small border-0 d-flex align-items-center gap-2 justify-content-center" role="alert">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>{errores.general}</span>
                  </div>
                )}

                {/* Form fields */}
                <div className="text-start">
                  <div className="mb-3">
                    <label className="form-label small fw-bold">Correo Electrónico</label>
                    <input
                      type="email"
                      className={`form-control ${errores.correo ? "is-invalid" : ""}`}
                      placeholder="nombre@empresa.com"
                      value={correo}
                      onChange={(e) => {
                        setCorreo(e.target.value);
                        setErrores({});
                      }}
                    />
                    {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
                  </div>

                  <div className="mb-4">
                    <label className="form-label small fw-bold">Contraseña</label>
                    <input
                      type="password"
                      className={`form-control ${errores.clave ? "is-invalid" : ""}`}
                      placeholder="••••••••"
                      value={clave}
                      onChange={(e) => {
                        setClave(e.target.value);
                        setErrores({});
                      }}
                    />
                    {errores.clave && <div className="invalid-feedback">{errores.clave}</div>}
                  </div>

                  <button className="btn btn-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2 shadow-sm" onClick={ingresar}>
                    <span>Ingresar</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

