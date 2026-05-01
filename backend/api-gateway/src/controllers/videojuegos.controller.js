import {
  listarVideojuegosRest,
  obtenerVideojuegoRest,
  crearVideojuegoRest,
  actualizarVideojuegoRest,
  eliminarVideojuegoRest
} from "../services/videojuegosClient.js";

import {
  guardarEnCentral,
  eliminarEnCentralPorOrigen
} from "../services/centralClient.js";

function formatearFechaMysql(fecha) {
  if (!fecha) {
    return null;
  }

  if (typeof fecha === "string") {
    return fecha.slice(0, 10);
  }

  return null;
}

function mapVideojuegoCentral(videojuego) {
  return {
    tipo: "VIDEOJUEGO",
    titulo: videojuego.titulo,
    descripcion: videojuego.descripcion,
    imagen_url: videojuego.imagen_url,
    fuente: "API_REST_VIDEOJUEGOS",
    id_origen: String(videojuego.id),
    fecha_estreno: formatearFechaMysql(videojuego.fecha_lanzamiento),
    rating: null
  };
}
export async function listarVideojuegos(req, res) {
  try {
    const data = await listarVideojuegosRest();

    res.json({
      ok: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al listar videojuegos desde gateway",
      error: error.message
    });
  }
}

export async function obtenerVideojuego(req, res) {
  try {
    const data = await obtenerVideojuegoRest(req.params.id);

    res.json({
      ok: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al obtener videojuego desde gateway",
      error: error.message
    });
  }
}

export async function crearVideojuego(req, res) {
  try {
    const videojuego = await crearVideojuegoRest(req.body);

    await guardarEnCentral(mapVideojuegoCentral(videojuego));

    res.status(201).json({
      ok: true,
      mensaje: "Videojuego creado y guardado en central",
      data: videojuego
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al crear videojuego desde gateway",
      error: error.message
    });
  }
}

export async function actualizarVideojuego(req, res) {
  try {
    const videojuego = await actualizarVideojuegoRest(req.params.id, req.body);

    await guardarEnCentral(mapVideojuegoCentral(videojuego));

    res.json({
      ok: true,
      mensaje: "Videojuego actualizado y sincronizado con central",
      data: videojuego
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al actualizar videojuego desde gateway",
      error: error.message
    });
  }
}

export async function eliminarVideojuego(req, res) {
  try {
    await eliminarVideojuegoRest(req.params.id);

    await eliminarEnCentralPorOrigen(
      "VIDEOJUEGO",
      "API_REST_VIDEOJUEGOS",
      req.params.id
    );

    res.json({
      ok: true,
      mensaje: "Videojuego eliminado y removido de central"
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al eliminar videojuego desde gateway",
      error: error.message
    });
  }
}