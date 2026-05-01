CREATE DATABASE IF NOT EXISTS bd_central;

USE bd_central;

CREATE TABLE IF NOT EXISTS catalogo_central (
    id INT AUTO_INCREMENT PRIMARY KEY,

    tipo ENUM('VIDEOJUEGO', 'PELICULA', 'SERIE') NOT NULL,

    titulo VARCHAR(255) NOT NULL,
    titulo_normalizado VARCHAR(255) NOT NULL,

    descripcion TEXT,
    imagen_url TEXT,

    fuente VARCHAR(50) NOT NULL,
    id_origen VARCHAR(100),

    fecha_estreno DATE,
    rating DECIMAL(3,1),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    UNIQUE KEY unique_catalogo (tipo, titulo_normalizado)
);