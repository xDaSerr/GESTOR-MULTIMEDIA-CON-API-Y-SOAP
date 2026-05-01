import { pool } from "../config/db.js";

export async function obtenerVideojuegos() {
  const [rows] = await pool.query(`
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      plataforma,
      fecha_lanzamiento,
      desarrollador,
      imagen_url,
      rawg_id,
      created_at,
      updated_at
    FROM videojuegos
    ORDER BY id DESC
  `);

  return rows;
}

export async function obtenerVideojuegoPorId(id) {
  const [rows] = await pool.query(
    `
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      plataforma,
      fecha_lanzamiento,
      desarrollador,
      imagen_url,
      rawg_id,
      created_at,
      updated_at
    FROM videojuegos
    WHERE id = ?
    `,
    [id]
  );

  return rows[0];
}

export async function buscarVideojuegosPorTitulo(titulo) {
  const [rows] = await pool.query(
    `
    SELECT 
      id,
      titulo,
      descripcion,
      genero,
      plataforma,
      fecha_lanzamiento,
      desarrollador,
      imagen_url,
      rawg_id,
      created_at,
      updated_at
    FROM videojuegos
    WHERE titulo LIKE ?
    ORDER BY titulo ASC
    `,
    [`%${titulo}%`]
  );

  return rows;
}

export async function crearVideojuego(videojuego) {
  const {
    titulo,
    descripcion,
    genero,
    plataforma,
    fecha_lanzamiento,
    desarrollador,
    imagen_url,
    rawg_id
  } = videojuego;

  const [result] = await pool.query(
    `
    INSERT INTO videojuegos (
      titulo,
      descripcion,
      genero,
      plataforma,
      fecha_lanzamiento,
      desarrollador,
      imagen_url,
      rawg_id
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      titulo,
      descripcion || null,
      genero || null,
      plataforma || null,
      fecha_lanzamiento || null,
      desarrollador || null,
      imagen_url || null,
      rawg_id || null
    ]
  );

  return obtenerVideojuegoPorId(result.insertId);
}

export async function actualizarVideojuego(id, videojuego) {
  const {
    titulo,
    descripcion,
    genero,
    plataforma,
    fecha_lanzamiento,
    desarrollador,
    imagen_url,
    rawg_id
  } = videojuego;

  await pool.query(
    `
    UPDATE videojuegos
    SET 
      titulo = ?,
      descripcion = ?,
      genero = ?,
      plataforma = ?,
      fecha_lanzamiento = ?,
      desarrollador = ?,
      imagen_url = ?,
      rawg_id = ?
    WHERE id = ?
    `,
    [
      titulo,
      descripcion || null,
      genero || null,
      plataforma || null,
      fecha_lanzamiento || null,
      desarrollador || null,
      imagen_url || null,
      rawg_id || null,
      id
    ]
  );

  return obtenerVideojuegoPorId(id);
}

export async function eliminarVideojuego(id) {
  const [result] = await pool.query(
    `
    DELETE FROM videojuegos
    WHERE id = ?
    `,
    [id]
  );

  return result.affectedRows > 0;
}