"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

export default function Navbar() {
    const router = useRouter();
    const [usuario, setUsuario] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem("usuario");
        if (storedUser) {
            try {
                setUsuario(JSON.parse(storedUser));
            } catch (e) {
                console.error("Error al leer usuario de localStorage:", e);
            }
        }
    }, []);
    
    const salir = () => {
        Swal.fire({
            title: "¿Cerrar sesión?",
            text: "Se cerrará la sesión actual de la plataforma",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#4f46e5",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Sí, salir",
            cancelButtonText: "Cancelar",
        }).then((result) => {
            if (result.isConfirmed) {
                localStorage.removeItem("usuario");
                router.push("/");
            }
        });
    };

    // Lectura defensiva con soporte para campos de BD (usu_correo, usu_nombre) y fallbacks
    const emailExistent = usuario?.correo || usuario?.usu_correo || "";
    const nombreExistent = usuario?.nombre || usuario?.usu_nombre || "";
    
    const emailToDisplay = emailExistent || "admin@sistema.com";
    const nombreToDisplay = nombreExistent || "Administrador";

    // Obtener inicial de forma segura
    let inicial = "A";
    if (nombreExistent && typeof nombreExistent === "string" && nombreExistent.length > 0) {
        inicial = nombreExistent.charAt(0).toUpperCase();
    } else if (emailExistent && typeof emailExistent === "string" && emailExistent.length > 0) {
        inicial = emailExistent.charAt(0).toUpperCase();
    }

    return (
        <nav className="navbar navbar-dark navbar-custom sticky-top">
            <div className="container">
                {/* Brand & Logo */}
                <div className="d-flex align-items-center gap-2">
                    <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="24" 
                        height="24" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        style={{ color: "#2dd4bf" }}
                    >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <span className="navbar-brand fw-bold mb-0" style={{ letterSpacing: "0.5px" }}>
                        Portal Empleados
                    </span>
                </div>

                {/* Session & Logout Button */}
                <div className="d-flex align-items-center gap-3">
                    {usuario && (
                        <div className="d-flex align-items-center gap-2 border-end border-secondary border-opacity-20 pe-3">
                            {/* Avatar circle */}
                            <div 
                                className="d-inline-flex align-items-center justify-content-center bg-indigo-950 text-indigo-300 rounded-circle text-center small fw-bold" 
                                style={{ width: "32px", height: "32px", border: "1px solid rgba(199, 210, 254, 0.2)" }}
                            >
                                {inicial}
                            </div>
                            
                            {/* User details (Hidden on mobile) */}
                            <div className="d-none d-md-flex flex-column text-start" style={{ lineHeight: "1.2" }}>
                                <span className="text-white fw-semibold" style={{ fontSize: "0.85rem" }}>
                                    {nombreToDisplay}
                                </span>
                                <span className="text-secondary-dim font-monospace" style={{ fontSize: "0.72rem" }}>
                                    {emailToDisplay}
                                </span>
                            </div>
                        </div>
                    )}

                    <button 
                        className="btn btn-outline-light btn-sm d-flex align-items-center gap-2 border-opacity-50 px-3 py-1.5" 
                        style={{ borderRadius: "8px" }} 
                        onClick={salir}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        <span className="d-none d-sm-inline" style={{ fontSize: "0.85rem" }}>Cerrar Sesión</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}