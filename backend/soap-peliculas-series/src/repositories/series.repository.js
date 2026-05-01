import { pool } from "../config/db.js";

function normalizarTitulo(titulo) {
  return titulo.trim().toLowerCase();
}

export async function listarSeries() {
  const [rows] = await pool.query(`
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      temporadas,
      capitulos,
      anio_inicio,
      anio_fin,
      imagen_url,
      rating,
      created_at,
      updated_at
    FROM series
    ORDER BY titulo ASC
  `);

  return rows;
}

export async function obtenerSeriePorId(id) {
  const [rows] = await pool.query(
    `
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      temporadas,
      capitulos,
      anio_inicio,
      anio_fin,
      imagen_url,
      rating,
      created_at,
      updated_at
    FROM series
    WHERE id = ?
    LIMIT 1
    `,
    [id]
  );

  return rows[0];
}

export async function buscarSeriePorTitulo(titulo) {
  const tituloNormalizado = normalizarTitulo(titulo);

  const [rows] = await pool.query(
    `
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      temporadas,
      capitulos,
      anio_inicio,
      anio_fin,
      imagen_url,
      rating,
      created_at,
      updated_at
    FROM series
    WHERE titulo_normalizado = ?
    LIMIT 1
    `,
    [tituloNormalizado]
  );

  return rows[0];
}

export async function crearSerie(data) {
  const tituloNormalizado = normalizarTitulo(data.titulo);

  const [result] = await pool.query(
    `
    INSERT INTO series (
  titulo,
  titulo_normalizado,
  descripcion,
  genero,
  temporadas,
  capitulos,
  anio_inicio,
  anio_fin,
  imagen_url,
  rating
)
VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      data.titulo,
      tituloNormalizado,
      data.descripcion || null,
      data.genero || null,
      data.temporadas || null,
      data.capitulos || null,
      data.anio_inicio || null,
      data.anio_fin || null,
      data.imagen_url || null,
      data.rating || null
    ]
  );

  return obtenerSeriePorId(result.insertId);
}

export async function actualizarSerie(id, data) {
  const serieActual = await obtenerSeriePorId(id);

  if (!serieActual) {
    return null;
  }

  const titulo = data.titulo || serieActual.titulo;
  const tituloNormalizado = normalizarTitulo(titulo);

  await pool.query(
    `
    UPDATE series
    SET
      titulo = ?,
      titulo_normalizado = ?,
      descripcion = ?,
      genero = ?,
      temporadas = ?,
      capitulos = ?,
      anio_inicio = ?,
      anio_fin = ?,
      imagen_url = ?,
      rating = ?
    WHERE id = ?
    `,
    [
      titulo,
      tituloNormalizado,
      data.descripcion ?? serieActual.descripcion,
      data.genero ?? serieActual.genero,
      data.temporadas ?? serieActual.temporadas,
      data.capitulos ?? serieActual.capitulos,
      data.anio_inicio ?? serieActual.anio_inicio,
      data.anio_fin ?? serieActual.anio_fin,
      data.imagen_url ?? serieActual.imagen_url,
      data.rating ?? serieActual.rating,
      id
    ]
  );

  return obtenerSeriePorId(id);
}

export async function eliminarSerie(id) {
  const [result] = await pool.query(
    `
    DELETE FROM series
    WHERE id = ?
    `,
    [id]
  );

  return result.affectedRows > 0;
}