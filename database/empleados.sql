CREATE DATABASE empleado;

CREATE TABLE usuario (
    usu_correo VARCHAR(150) PRIMARY KEY,
    usu_clave VARCHAR(80) NOT NULL,
    usu_estado CHAR(1)
);

INSERT INTO usuario
VALUES (
    'admin@empresa.com',
    '123456',
    'A'
);

CREATE TABLE empleado (
    emp_id SERIAL PRIMARY KEY,
    emp_cedula VARCHAR(13),
    emp_nombre VARCHAR(100),
    emp_apellido VARCHAR(100),
    emp_direccion VARCHAR(120),
    emp_telefono VARCHAR(10),
    emp_tipo_sangre VARCHAR(5),
    emp_sueldo NUMERIC(10,2)
);