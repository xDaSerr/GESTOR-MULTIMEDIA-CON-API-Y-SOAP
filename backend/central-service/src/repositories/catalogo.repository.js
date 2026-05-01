import { pool } from "../config/db.js";

function normalizarTitulo(titulo) {
  return titulo.trim().toLowerCase();
}

export async function listarCatalogo() {
  const [rows] = await pool.query(`
    SELECT 
      id,
      tipo,
      titulo,
      descripcion,
      imagen_url,
      fuente,
      id_origen,
      fecha_estreno,
      rating,
      created_at,
      updated_at
    FROM catalogo_central
    ORDER BY updated_at DESC
  `);

  return rows;
}

export async function buscarEnCatalogoCentral(tipo, titulo) {
  const tituloNormalizado = normalizarTitulo(titulo);

  const [rows] = await pool.query(
    `
    SELECT 
      id,
      tipo,
      titulo,
      descripcion,
      imagen_url,
      fuente,
      id_origen,
      fecha_estreno,
      rating,
      created_at,
      updated_at
    FROM catalogo_central
    WHERE tipo = ? AND titulo_normalizado = ?
    LIMIT 1
    `,
    [tipo, tituloNormalizado]
  );

  return rows[0];
}

export async function obtenerPorId(id) {
  const [rows] = await pool.query(
    `
    SELECT 
      id,
      tipo,
      titulo,
      descripcion,
      imagen_url,
      fuente,
      id_origen,
      fecha_estreno,
      rating,
      created_at,
      updated_at
    FROM catalogo_central
    WHERE id = ?
    `,
    [id]
  );

  return rows[0];
}

export async function guardarEnCatalogoCentral(contenido) {
  const {
    tipo,
    titulo,
    descripcion,
    imagen_url,
    fuente,
    id_origen,
    fecha_estreno,
    rating
  } = contenido;

  const tituloNormalizado = normalizarTitulo(titulo);

  // Primero revisamos si ya existe por origen.
  // Esto evita errores cuando cambia el título, por ejemplo:
  // Avatar (2009) -> Avatar
  if (id_origen) {
    const existentePorOrigen = await buscarPorOrigen(tipo, fuente, String(id_origen));

    if (existentePorOrigen) {
      await pool.query(
        `
        UPDATE catalogo_central
        SET
          titulo = ?,
          titulo_normalizado = ?,
          descripcion = ?,
          imagen_url = ?,
          fecha_estreno = ?,
          rating = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE tipo = ? AND fuente = ? AND id_origen = ?
        `,
        [
          titulo,
          tituloNormalizado,
          descripcion || null,
          imagen_url || null,
          fecha_estreno || null,
          rating || null,
          tipo,
          fuente,
          String(id_origen)
        ]
      );

      return buscarPorOrigen(tipo, fuente, String(id_origen));
    }
  }

  // Si no existe por origen, intentamos insertar o actualizar por título.
  const [result] = await pool.query(
    `
    INSERT INTO catalogo_central (
      tipo,
      titulo,
      titulo_normalizado,
      descripcion,
      imagen_url,
      fuente,
      id_origen,
      fecha_estreno,
      rating
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      titulo = VALUES(titulo),
      descripcion = VALUES(descripcion),
      imagen_url = VALUES(imagen_url),
      fuente = VALUES(fuente),
      id_origen = VALUES(id_origen),
      fecha_estreno = VALUES(fecha_estreno),
      rating = VALUES(rating),
      updated_at = CURRENT_TIMESTAMP
    `,
    [
      tipo,
      titulo,
      tituloNormalizado,
      descripcion || null,
      imagen_url || null,
      fuente,
      id_origen ? String(id_origen) : null,
      fecha_estreno || null,
      rating || null
    ]
  );

  if (result.insertId) {
    return obtenerPorId(result.insertId);
  }

  return buscarEnCatalogoCentral(tipo, titulo);
}

export async function eliminarDelCatalogo(id) {
  const [result] = await pool.query(
    `
    DELETE FROM catalogo_central
    WHERE id = ?
    `,
    [id]
  );

  return result.affectedRows > 0;
}

export async function buscarPorOrigen(tipo, fuente, id_origen) {
  const [rows] = await pool.query(
    `
    SELECT 
      id,
      tipo,
      titulo,
      descripcion,
      imagen_url,
      fuente,
      id_origen,
      fecha_estreno,
      rating,
      created_at,
      updated_at
    FROM catalogo_central
    WHERE tipo = ? AND fuente = ? AND id_origen = ?
    LIMIT 1
    `,
    [tipo, fuente, id_origen]
  );

  return rows[0];
}

export async function eliminarPorOrigen(tipo, fuente, id_origen) {
  const [result] = await pool.query(
    `
    DELETE FROM catalogo_central
    WHERE tipo = ? AND fuente = ? AND id_origen = ?
    `,
    [tipo, fuente, id_origen]
  );

  return result.affectedRows > 0;
}