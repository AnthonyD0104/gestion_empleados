# Gestión de Empleados

Sistema web desarrollado con Next.js y PostgreSQL para la gestión de empleados mediante operaciones CRUD (Crear, Consultar, Actualizar y Eliminar).

## Tecnologías Utilizadas

- Next.js
- React
- PostgreSQL
- Bootstrap 5
- SweetAlert2
- Node.js

## Funcionalidades

### Autenticación

- Inicio de sesión mediante correo y contraseña.
- Validación de credenciales desde PostgreSQL.

### Gestión de Empleados

- Registrar empleados.
- Consultar empleados.
- Actualizar empleados.
- Eliminar empleados.
- Confirmación de eliminación mediante SweetAlert2.

## Instalación

### Clonar el repositorio

```bash
git clone https://github.com/AnthonyD0104/gestion_empleados.git
```

### Ingresar al proyecto

```bash
cd gestion_empleados
```

### Instalar dependencias

```bash
npm install
```

### Crear la base de datos

Crear una base de datos llamada:

```sql
empleado
```

### Ejecutar el script SQL

El script de creación de tablas se encuentra en:

```text
database/empleado.sql
```

### Configurar la conexión a PostgreSQL

Editar el archivo:

```text
lib/db.js
```

Ejemplo:

```javascript
import { Pool } from "pg";

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "empleado",
    password: "admin",
    port: 5433,
});

export default pool;
```

### Ejecutar el proyecto

```bash
npm run dev
```

Abrir en el navegador:

```text
http://localhost:3000
```

## Usuario de Prueba

| Correo | Contraseña |
|---------|---------|
| admin@admin.com | 123456 |

## Estructura del Proyecto

```text
app/
├── api/
│   ├── empleados/
│   └── login/
├── empleados/
└── components/

database/
└── empleado.sql

lib/
└── db.js
```

## Autor

Anthony Dávila

Proyecto desarrollado para la asignatura de Desarrollo Web y Aplicaciones Móviles.
