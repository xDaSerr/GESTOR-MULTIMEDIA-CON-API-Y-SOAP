CREATE DATABASE IF NOT EXISTS bd_peliculas_series;

USE bd_peliculas_series;

CREATE TABLE IF NOT EXISTS peliculas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    titulo_normalizado VARCHAR(255) NOT NULL UNIQUE,
    descripcion TEXT,
    genero VARCHAR(100),
    director VARCHAR(255),
    anio INT,
    imagen_url TEXT,
    rating DECIMAL(3,1),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS series (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    titulo_normalizado VARCHAR(255) NOT NULL UNIQUE,
    descripcion TEXT,
    genero VARCHAR(100),
    temporadas INT,
    anio_inicio INT,
    anio_fin INT,
    imagen_url TEXT,
    rating DECIMAL(3,1),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO peliculas (
    titulo, titulo_normalizado, descripcion, genero, director, anio, imagen_url, rating
)
VALUES
(
    'Interestelar',
    'interestelar',
    'Película de ciencia ficción sobre viajes espaciales y el tiempo.',
    'Ciencia ficción',
    'Christopher Nolan',
    2014,
    'https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg',
    4.8
)
ON DUPLICATE KEY UPDATE titulo = titulo;

INSERT INTO series (
    titulo, titulo_normalizado, descripcion, genero, temporadas, anio_inicio, anio_fin, imagen_url, rating
)
VALUES
(
    'Breaking Bad',
    'breaking bad',
    'Serie sobre un profesor de química que entra al mundo criminal.',
    'Drama',
    5,
    2008,
    2013,
    'https://upload.wikimedia.org/wikipedia/en/6/61/Breaking_Bad_title_card.png',
    4.9
)
ON DUPLICATE KEY UPDATE titulo = titulo;