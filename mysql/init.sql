CREATE DATABASE IF NOT EXISTS cvdb;

USE cvdb;

CREATE TABLE persona (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100),
    apellido VARCHAR(100),
    ciudad VARCHAR(100),
    foto VARCHAR(500)
);

CREATE TABLE formacion (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(200),
    institucion VARCHAR(200),
    anio VARCHAR(10),
    persona_id INT,
    FOREIGN KEY (persona_id) REFERENCES persona(id)
);

INSERT INTO persona (nombre, apellido, ciudad, foto)
VALUES (
    'Hans',
    'Andrade',
    'La Paz',
    'https://i.postimg.cc/fLnwh8cv/rojo-fotor-bg-remover-20240712212551.png'
);

INSERT INTO formacion (titulo, institucion, anio, persona_id)
VALUES
(
    'LICENCIADO EN INFORMATICA CON MENCION EN INGENIERIA EN SISTEMAS',
    'UNIVERSIDAD MAYOR DE SAN ANDRES',
    '2023',
    1
);