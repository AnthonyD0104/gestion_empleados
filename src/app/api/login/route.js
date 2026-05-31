import pool from '../../../lib/db.js';

export async function POST(request) {
    try {
        const body = await request.json();

        const result = await pool.query(
            `SELECT * FROM usuario
       WHERE usu_correo = $1 AND usu_clave = $2`,
            [body.correo, body.clave]
        );

        if (result.rows.length === 0) {
            return Response.json(
                { error: "Credenciales incorrectas" },
                { status: 401 }
            );
        }

        return Response.json(result.rows[0]);
    } catch (error) {
        console.error(error);

        return Response.json(
            { error: "Error al iniciar sesión" },
            { status: 500 }
        );
    }
}
