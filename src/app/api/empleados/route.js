import pool from '../../../lib/db.js';

export async function GET() {
    try {
        const result = await pool.query('SELECT * FROM empleado ORDER BY emp_id');
        return Response.json(result.rows);
    } catch (error) {
        console.error('Error al obtener a los empleados:', error);
        return Response.json({ error: 'Error al obtener a los empleados' }, {
            headers: { 'Content-Type': 'application/json' },
            status: 500
        });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();
        const result = await pool.query(
            `INSERT INTO empleado 
            (emp_cedula, emp_nombre, emp_apellido, emp_direccion, emp_telefono, emp_tipo_sangre, emp_sueldo)
             VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`,
            [body.cedula, body.nombre, body.apellido, body.direccion, body.telefono, body.tipo_sangre, body.sueldo]);
        return Response.json(result.rows[0], { status: 201 });
    } catch (error) {
        console.error('Error al crear el empleado:', error);
        return Response.json({ error: 'Error al crear el empleado' }, {
            headers: { 'Content-Type': 'application/json' },
            status: 500
        });
    }
}

export async function PUT(request) {
    try {
        const body = await request.json();
        const result = await pool.query(
            `UPDATE empleado 
            SET emp_cedula = $1, emp_nombre = $2, emp_apellido = $3, emp_direccion = $4, emp_telefono = $5, emp_tipo_sangre = $6, emp_sueldo = $7
            WHERE emp_id = $8
            RETURNING *`,
            [body.cedula, body.nombre, body.apellido, body.direccion, body.telefono, body.tipo_sangre, body.sueldo, body.id]
        );
        return Response.json(result.rows[0], { status: 200 });
    } catch (error) {
        console.error('Error al actualizar el empleado:', error);
        return Response.json({ error: 'Error al actualizar el empleado' }, {
            headers: { 'Content-Type': 'application/json' },
            status: 500
        });
    }
}

export async function DELETE(request) {
    try {
        const body = await request.json();

        await pool.query(
            "DELETE FROM empleado WHERE emp_id = $1",
            [body.id]
        );

        return Response.json({
            mensaje: "Empleado eliminado"
        });

    } catch (error) {
        console.error(error);

        return Response.json(
            { error: "Error al eliminar empleado" },
            { status: 500 }
        );
    }
}