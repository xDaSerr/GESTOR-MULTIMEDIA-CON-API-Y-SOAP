import { pool } from "../config/db.js";

function normalizarTitulo(titulo) {
  return titulo.trim().toLowerCase();
}

export async function listarPeliculas() {
  const [rows] = await pool.query(`
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      director,
      anio,
      duracion_minutos,
      imagen_url,
      rating,
      created_at,
      updated_at
    FROM peliculas
    ORDER BY titulo ASC
  `);

  return rows;
}

export async function obtenerPeliculaPorId(id) {
  const [rows] = await pool.query(
    `
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      director,
      anio,
      duracion_minutos,
      imagen_url,
      rating,
      created_at,
      updated_at
    FROM peliculas
    WHERE id = ?
    LIMIT 1
    `,
    [id]
  );

  return rows[0];
}

export async function buscarPeliculaPorTitulo(titulo) {
  const tituloNormalizado = normalizarTitulo(titulo);

  const [rows] = await pool.query(
    `
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      director,
      anio,
      duracion_minutos,
      imagen_url,
      rating,
      created_at,
      updated_at
    FROM peliculas
    WHERE titulo_normalizado = ?
    LIMIT 1
    `,
    [tituloNormalizado]
  );

  return rows[0];
}

export async function crearPelicula(data) {
  const tituloNormalizado = normalizarTitulo(data.titulo);

  const [result] = await pool.query(
  `
  INSERT INTO peliculas (
  titulo,
  titulo_normalizado,
  descripcion,
  genero,
  director,
  anio,
  duracion_minutos,
  imagen_url,
  rating
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `,
  [
    data.titulo,
    tituloNormalizado,
    data.descripcion || null,
    data.genero || null,
    data.director || null,
    data.anio || null,
    data.duracion_minutos || null,
    data.imagen_url || null,
    data.rating || null
  ]
);

  return obtenerPeliculaPorId(result.insertId);
}

export async function actualizarPelicula(id, data) {
  const peliculaActual = await obtenerPeliculaPorId(id);

  if (!peliculaActual) {
    return null;
  }

  const titulo = data.titulo || peliculaActual.titulo;
  const tituloNormalizado = normalizarTitulo(titulo);

  await pool.query(
  `
  UPDATE peliculas
  SET
    titulo = ?,
    titulo_normalizado = ?,
    descripcion = ?,
    genero = ?,
    director = ?,
    anio = ?,
    duracion_minutos = ?,
    imagen_url = ?,
    rating = ?
  WHERE id = ?
  `,
  [
    titulo,
    tituloNormalizado,
    data.descripcion ?? peliculaActual.descripcion,
    data.genero ?? peliculaActual.genero,
    data.director ?? peliculaActual.director,
    data.anio ?? peliculaActual.anio,
    data.duracion_minutos ?? peliculaActual.duracion_minutos,
    data.imagen_url ?? peliculaActual.imagen_url,
    data.rating ?? peliculaActual.rating,
    id
  ]
);

  return obtenerPeliculaPorId(id);
}

export async function eliminarPelicula(id) {
  const [result] = await pool.query(
    `
    DELETE FROM peliculas
    WHERE id = ?
    `,
    [id]
  );

  return result.affectedRows > 0;
}