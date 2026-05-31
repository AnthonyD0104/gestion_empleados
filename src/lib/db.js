import {Pool} from 'pg';

const pool = new Pool({
user: 'postgres',
host: 'localhost',
database: 'empleado',
password: 'admin',
port: 5433,
});

export default pool;