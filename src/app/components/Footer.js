"use client";
import React from "react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer bg-slate-900 py-4 mt-auto border-top border-secondary border-opacity-10 text-muted">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                        <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-indigo-400">
                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            <span className="text-white fw-bold h6 mb-0 letter-spacing-wide">Portal de Empleados</span>
                        </div>
                        <p className="small text-secondary-dim mt-2 mb-0">
                            Plataforma creada por Anthony Dávila
                        </p>
                    </div>

                    <div className="col-md-6 text-center text-md-end">
                        <div className="d-flex flex-column align-items-center align-items-md-end gap-1">
                            <span className="small text-secondary-dim">
                                {currentYear} Desarrollo de App Web 
                            </span>
                            <span className="badge bg-indigo-950 text-indigo-300 font-monospace" style={{ fontSize: "0.75rem" }}>
                                v1.0.0
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
