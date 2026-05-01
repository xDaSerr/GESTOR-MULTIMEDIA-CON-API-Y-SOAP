CREATE DATABASE IF NOT EXISTS bd_videojuegos;

USE bd_videojuegos;

CREATE TABLE IF NOT EXISTS videojuegos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    genero VARCHAR(100),
    plataforma VARCHAR(100),
    fecha_lanzamiento DATE,
    desarrollador VARCHAR(255),
    imagen_url TEXT,
    rawg_id VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);