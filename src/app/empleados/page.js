"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Navbar from "../components/Navbar";

// Validador oficial del dígito verificador de la cédula ecuatoriana (Módulo 10)
const validarCedulaEcuatoriana = (cedula) => {
    // Debe tener exactamente 10 dígitos numéricos
    if (!/^\d{10}$/.test(cedula)) {
        return false;
    }

    // Código de provincia (primeros dos dígitos) entre 01 y 24, o 30 (registro consular)
    const provincia = parseInt(cedula.substring(0, 2), 10);
    if (provincia < 1 || (provincia > 24 && provincia !== 30)) {
        return false;
    }

    // Tercer dígito debe ser menor a 6 para personas naturales
    const tercerDigito = parseInt(cedula.charAt(2), 10);
    if (tercerDigito >= 6) {
        return false;
    }

    // Algoritmo de Coeficientes (2, 1, 2, 1, 2, 1, 2, 1, 2)
    const coeficientes = [2, 1, 2, 1, 2, 1, 2, 1, 2];
    let suma = 0;

    for (let i = 0; i < 9; i++) {
        let valor = parseInt(cedula.charAt(i), 10) * coeficientes[i];
        if (valor >= 10) {
            valor -= 9;
        }
        suma += valor;
    }

    const verificadorCalculado = (Math.ceil(suma / 10) * 10) - suma;
    const verificadorReal = parseInt(cedula.charAt(9), 10);

    // Si el verificador es 10, se traduce como 0
    const digitoFinal = verificadorCalculado === 10 ? 0 : verificadorCalculado;

    return digitoFinal === verificadorReal;
};

export default function Empleados() {
    const router = useRouter();
    const [cedula, setCedula] = useState("");
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [direccion, setDireccion] = useState("");
    const [telefono, setTelefono] = useState("");
    const [tipoSangre, setTipoSangre] = useState("");
    const [sueldo, setSueldo] = useState("");

    const [empleados, setEmpleados] = useState([]);
    const [mostrarModal, setMostrarModal] = useState(false);
    const [errores, setErrores] = useState({});
    const [empleadoId, setEmpleadoId] = useState(null);
    const [editando, setEditando] = useState(false);
    
    // Filtro de búsqueda en tiempo real
    const [filtro, setFiltro] = useState("");

    useEffect(() => {
        const usuario = localStorage.getItem("usuario");
        if (!usuario) {
            router.push("/");
            return;
        }
        cargarEmpleados();
    }, []);

    const cargarEmpleados = async () => {
        try {
            const response = await fetch("/api/empleados");
            const data = await response.json();
            setEmpleados(data);
        } catch (error) {
            console.error("Error al cargar empleados:", error);
        }
    };

    const limpiar = () => {
        setCedula("");
        setNombre("");
        setApellido("");
        setDireccion("");
        setTelefono("");
        setTipoSangre("");
        setSueldo("");
        setErrores({});
        setEmpleadoId(null);
        setEditando(false);
    };

    const guardar = async () => {
        let nuevosErrores = {};

        const cedulaTrimmed = cedula.trim();
        if (!cedulaTrimmed) {
            nuevosErrores.cedula = "Debe ingresar la cédula";
        } else if (!validarCedulaEcuatoriana(cedulaTrimmed)) {
            nuevosErrores.cedula = "Cédula no válida";
        }
        if (!nombre.trim()) nuevosErrores.nombre = "Debe ingresar el nombre";
        if (!apellido.trim()) nuevosErrores.apellido = "Debe ingresar el apellido";
        if (!direccion.trim()) nuevosErrores.direccion = "Debe ingresar la dirección";
        if (!telefono.trim()) nuevosErrores.telefono = "Debe ingresar el teléfono";
        if (!tipoSangre.trim()) nuevosErrores.tipoSangre = "Debe ingresar el tipo de sangre";
        if (!sueldo.toString().trim()) nuevosErrores.sueldo = "Debe ingresar el sueldo";

        setErrores(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) {
            return;
        }

        try {
            let response;

            if (editando) {
                response = await fetch("/api/empleados", {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        id: empleadoId,
                        cedula,
                        nombre,
                        apellido,
                        direccion,
                        telefono,
                        tipo_sangre: tipoSangre,
                        sueldo: parseFloat(sueldo),
                    }),
                });
            } else {
                response = await fetch("/api/empleados", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        cedula,
                        nombre,
                        apellido,
                        direccion,
                        telefono,
                        tipo_sangre: tipoSangre,
                        sueldo: parseFloat(sueldo),
                    }),
                });
            }

            if (!response.ok) {
                throw new Error("Error al guardar empleado");
            }

            Swal.fire({
                icon: "success",
                title: "Operación Exitosa",
                text: editando
                    ? "Empleado actualizado correctamente"
                    : "Empleado registrado correctamente",
                confirmButtonColor: "#4f46e5",
            });

            cargarEmpleados();
            limpiar();
            setMostrarModal(false);
        } catch (error) {
            console.error(error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No se pudo guardar el empleado",
                confirmButtonColor: "#4f46e5",
            });
        }
    };

    const editarEmpleado = (empleado) => {
        setEmpleadoId(empleado.emp_id);

        setCedula(empleado.emp_cedula);
        setNombre(empleado.emp_nombre);
        setApellido(empleado.emp_apellido);
        setDireccion(empleado.emp_direccion);
        setTelefono(empleado.emp_telefono);
        setTipoSangre(empleado.emp_tipo_sangre);
        setSueldo(empleado.emp_sueldo);

        setEditando(true);
        setMostrarModal(true);
    };

    const eliminarEmpleado = async (id) => {
        const resultado = await Swal.fire({
            title: "¿Eliminar empleado?",
            text: "Esta acción no se puede deshacer y borrará el registro de forma permanente",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#f43f5e",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Sí, eliminar",
            cancelButtonText: "Cancelar",
        });

        if (!resultado.isConfirmed) return;

        try {
            const response = await fetch("/api/empleados", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    id,
                }),
            });

            if (!response.ok) {
                throw new Error("Error al eliminar");
            }

            cargarEmpleados();

            Swal.fire({
                title: "Eliminado",
                text: "El empleado ha sido removido del sistema",
                icon: "success",
                confirmButtonColor: "#4f46e5",
            });
        } catch (error) {
            console.error(error);
            Swal.fire({
                title: "Error",
                text: "No se pudo eliminar el empleado",
                icon: "error",
                confirmButtonColor: "#4f46e5",
            });
        }
    };

    // Lógica del filtro reactivo en tiempo real
    const empleadosFiltrados = empleados.filter((emp) => {
        const buscar = filtro.trim().toLowerCase();
        if (!buscar) return true;
        
        return (
            (emp.emp_cedula || "").toLowerCase().includes(buscar) ||
            (emp.emp_nombre || "").toLowerCase().includes(buscar) ||
            (emp.emp_apellido || "").toLowerCase().includes(buscar)
        );
    });

    return (
        <>
            <Navbar />
            <div className="container mt-4 mb-5 fade-in">
                
                {/* Header Actions */}
                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
                    <div>
                        <h2 className="fw-bold text-slate-900 mb-1">Panel de Control</h2>
                        <p className="text-muted small mb-0">Gestiona, registra y edita la plantilla de personal</p>
                    </div>
                    <div>
                        <button
                            className="btn btn-success d-inline-flex align-items-center gap-2 shadow-sm"
                            onClick={() => {
                                limpiar();
                                setEmpleadoId(null);
                                setEditando(false);
                                setMostrarModal(true);
                            }}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19"></line>
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                            </svg>
                            <span>Registrar Empleado</span>
                        </button>
                    </div>
                </div>

                {/* Main Content Card */}
                <div className="card shadow-sm">
                    <div className="card-header bg-white py-3">
                        <div className="row align-items-center gap-3 gap-md-0">
                            
                            {/* Card Title & Badge */}
                            <div className="col-md-6 d-flex align-items-center gap-2">
                                <h5 className="fw-bold mb-0 text-slate-900">Listado de Empleados</h5>
                                <span className="badge bg-indigo-50 text-indigo-600 rounded-pill px-2.5 py-1.5 small font-weight-medium">
                                    {empleadosFiltrados.length} {empleadosFiltrados.length === 1 ? 'registro' : 'registros'}
                                </span>
                            </div>
                            
                            {/* Real-time Search Input */}
                            <div className="col-md-6">
                                <div className="input-group">
                                    <span className="input-group-text bg-white border-end-0 py-2 text-muted">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <circle cx="11" cy="11" r="8"/>
                                            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control border-start-0 py-2 ps-1"
                                        placeholder="Buscar por cédula, nombre o apellido..."
                                        value={filtro}
                                        onChange={(e) => setFiltro(e.target.value)}
                                    />
                                    {filtro && (
                                        <button 
                                            className="btn btn-light border" 
                                            type="button" 
                                            onClick={() => setFiltro("")}
                                            style={{ borderTopLeftRadius: "0 !important", borderBottomLeftRadius: "0 !important" }}
                                        >
                                            Limpiar
                                        </button>
                                    )}
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="card-body p-0">
                        {empleadosFiltrados.length > 0 ? (
                            <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                    <thead className="table-light text-secondary-dim font-weight-medium small">
                                        <tr>
                                            <th>Cédula</th>
                                            <th>Nombre Completo</th>
                                            <th>Dirección</th>
                                            <th>Teléfono</th>
                                            <th className="text-center">Tipo Sangre</th>
                                            <th className="text-end">Sueldo</th>
                                            <th className="text-center" style={{ width: "180px" }}>Acciones</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {empleadosFiltrados.map((empleado) => (
                                            <tr key={empleado.emp_id}>
                                                <td className="font-monospace text-muted">{empleado.emp_cedula}</td>
                                                <td>
                                                    <div className="fw-semibold text-slate-900">
                                                        {empleado.emp_nombre} {empleado.emp_apellido}
                                                    </div>
                                                </td>
                                                <td className="text-muted small">{empleado.emp_direccion}</td>
                                                <td className="small">{empleado.emp_telefono}</td>
                                                <td className="text-center">
                                                    <span className="badge badge-indigo rounded-pill px-2.5 py-1">
                                                        {empleado.emp_tipo_sangre}
                                                    </span>
                                                </td>
                                                <td className="text-end">
                                                    <span className="fw-semibold text-slate-900">
                                                        ${parseFloat(empleado.emp_sueldo).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="d-flex justify-content-center gap-2">
                                                        <button
                                                            className="btn btn-warning btn-sm d-inline-flex align-items-center gap-1"
                                                            onClick={() => editarEmpleado(empleado)}
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                                <path d="M12 20h9"></path>
                                                                <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                                                            </svg>
                                                            <span>Editar</span>
                                                        </button>
                                                        <button
                                                            className="btn btn-danger btn-sm d-inline-flex align-items-center gap-1"
                                                            onClick={() => eliminarEmpleado(empleado.emp_id)}
                                                        >
                                                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                                <polyline points="3 6 5 6 21 6"></polyline>
                                                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                                            </svg>
                                                            <span>Eliminar</span>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-5 px-4">
                                <div className="d-inline-flex align-items-center justify-content-center bg-light text-muted rounded-circle mb-3" style={{ width: "64px", height: "64px" }}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <circle cx="11" cy="11" r="8"/>
                                        <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                                    </svg>
                                </div>
                                <h5 className="fw-bold text-slate-900 mb-1">Sin coincidencias encontradas</h5>
                                <p className="text-muted small mb-3">No hay empleados registrados que coincidan con la búsqueda "{filtro}"</p>
                                <button className="btn btn-primary btn-sm px-3" onClick={() => setFiltro("")}>
                                    Mostrar todos los empleados
                                </button>
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* Premium Registration/Editing Modal */}
            {mostrarModal && (
                <>
                    <div className="modal-backdrop fade show"></div>
                    <div className="modal show d-block" tabIndex="-1" role="dialog">
                        <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div className="modal-content border-0 shadow-lg">
                                
                                {/* Modal Header */}
                                <div className="modal-header bg-light">
                                    <div className="d-flex align-items-center gap-2">
                                        <div className="bg-primary bg-opacity-10 p-2 rounded-3 text-primary">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                                <circle cx="9" cy="7" r="4" />
                                                <line x1="19" y1="8" x2="19" y2="14" />
                                                <line x1="16" y1="11" x2="22" y2="11" />
                                            </svg>
                                        </div>
                                        <h5 className="modal-title fw-bold text-slate-900">
                                            {editando ? "Editar Datos del Empleado" : "Registrar Nuevo Empleado"}
                                        </h5>
                                    </div>
                                    <button
                                        className="btn-close"
                                        aria-label="Close"
                                        onClick={() => setMostrarModal(false)}
                                    />
                                </div>

                                {/* Modal Body with 2-Column Responsive Grid */}
                                <div className="modal-body p-4">
                                    <div className="row g-3">
                                        
                                        {/* Cédula field */}
                                        <div className="col-md-6">
                                            <label className="form-label">Cédula</label>
                                            <input
                                                className={`form-control ${errores.cedula ? "is-invalid" : ""}`}
                                                placeholder="Ej. 1712345678"
                                                value={cedula}
                                                onChange={(e) => setCedula(e.target.value)}
                                            />
                                            <div className="invalid-feedback">{errores.cedula}</div>
                                        </div>

                                        {/* Tipo Sangre field */}
                                        <div className="col-md-6">
                                            <label className="form-label">Tipo de Sangre</label>
                                            <input
                                                className={`form-control ${errores.tipoSangre ? "is-invalid" : ""}`}
                                                placeholder="Ej. O+, AB-"
                                                value={tipoSangre}
                                                onChange={(e) => setTipoSangre(e.target.value)}
                                            />
                                            <div className="invalid-feedback">{errores.tipoSangre}</div>
                                        </div>

                                        {/* Nombre field */}
                                        <div className="col-md-6">
                                            <label className="form-label">Nombres</label>
                                            <input
                                                className={`form-control ${errores.nombre ? "is-invalid" : ""}`}
                                                placeholder="Nombres del empleado"
                                                value={nombre}
                                                onChange={(e) => setNombre(e.target.value)}
                                            />
                                            <div className="invalid-feedback">{errores.nombre}</div>
                                        </div>

                                        {/* Apellido field */}
                                        <div className="col-md-6">
                                            <label className="form-label">Apellidos</label>
                                            <input
                                                className={`form-control ${errores.apellido ? "is-invalid" : ""}`}
                                                placeholder="Apellidos del empleado"
                                                value={apellido}
                                                onChange={(e) => setApellido(e.target.value)}
                                            />
                                            <div className="invalid-feedback">{errores.apellido}</div>
                                        </div>

                                        {/* Dirección field (Full width) */}
                                        <div className="col-12">
                                            <label className="form-label">Dirección Domiciliaria</label>
                                            <input
                                                className={`form-control ${errores.direccion ? "is-invalid" : ""}`}
                                                placeholder="Calle Principal, Secundaria, Nro de Casa"
                                                value={direccion}
                                                onChange={(e) => setDireccion(e.target.value)}
                                            />
                                            <div className="invalid-feedback">{errores.direccion}</div>
                                        </div>

                                        {/* Teléfono field */}
                                        <div className="col-md-6">
                                            <label className="form-label">Número de Teléfono</label>
                                            <input
                                                className={`form-control ${errores.telefono ? "is-invalid" : ""}`}
                                                placeholder="Ej. 0991234567"
                                                value={telefono}
                                                onChange={(e) => setTelefono(e.target.value)}
                                            />
                                            <div className="invalid-feedback">{errores.telefono}</div>
                                        </div>

                                        {/* Sueldo field */}
                                        <div className="col-md-6">
                                            <label className="form-label">Sueldo Mensual ($)</label>
                                            <div className="input-group">
                                                <span className="input-group-text bg-light">$</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    className={`form-control ${errores.sueldo ? "is-invalid" : ""}`}
                                                    placeholder="0.00"
                                                    value={sueldo}
                                                    onChange={(e) => setSueldo(e.target.value)}
                                                />
                                                <div className="invalid-feedback">{errores.sueldo}</div>
                                            </div>
                                        </div>

                                    </div>
                                </div>

                                {/* Modal Footer */}
                                <div className="modal-footer bg-light">
                                    <button
                                        className="btn btn-light px-4 border"
                                        onClick={() => setMostrarModal(false)}
                                    >
                                        Cancelar
                                    </button>
                                    <button
                                        className="btn btn-primary px-4 d-inline-flex align-items-center gap-2"
                                        onClick={guardar}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
                                            <polyline points="17 21 17 13 7 13 7 21"/>
                                            <polyline points="7 3 7 8 15 8"/>
                                        </svg>
                                        <span>{editando ? "Actualizar" : "Guardar"}</span>
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}