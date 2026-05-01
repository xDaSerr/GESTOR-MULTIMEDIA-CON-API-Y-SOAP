import {
  listarCatalogo,
  buscarEnCatalogoCentral,
  guardarEnCatalogoCentral,
  obtenerPorId,
  eliminarDelCatalogo,
  buscarPorOrigen,
  eliminarPorOrigen
} from "../repositories/catalogo.repository.js";

const TIPOS_VALIDOS = ["VIDEOJUEGO", "PELICULA", "SERIE"];

export async function listarContenidoCentral(req, res) {
  try {
    const catalogo = await listarCatalogo();

    res.json({
      ok: true,
      data: catalogo
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al listar catálogo central",
      error: error.message
    });
  }
}

export async function buscarContenidoCentral(req, res) {
  try {
    const { tipo, titulo } = req.query;

    if (!tipo || !titulo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debes enviar tipo y titulo"
      });
    }

    if (!TIPOS_VALIDOS.includes(tipo)) {
      return res.status(400).json({
        ok: false,
        mensaje: "Tipo inválido. Usa VIDEOJUEGO, PELICULA o SERIE"
      });
    }

    const contenido = await buscarEnCatalogoCentral(tipo, titulo);

    if (!contenido) {
      return res.status(404).json({
        ok: false,
        encontrado: false,
        mensaje: "Contenido no encontrado en la base central"
      });
    }

    res.json({
      ok: true,
      encontrado: true,
      data: contenido
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al buscar en catálogo central",
      error: error.message
    });
  }
}

export async function obtenerContenidoCentralPorId(req, res) {
  try {
    const { id } = req.params;

    const contenido = await obtenerPorId(id);

    if (!contenido) {
      return res.status(404).json({
        ok: false,
        mensaje: "Contenido no encontrado"
      });
    }

    res.json({
      ok: true,
      data: contenido
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al obtener contenido",
      error: error.message
    });
  }
}

export async function guardarContenidoCentral(req, res) {
  try {
    const {
      tipo,
      titulo,
      descripcion,
      imagen_url,
      fuente,
      id_origen,
      fecha_estreno,
      rating
    } = req.body;

    if (!tipo || !titulo || !fuente) {
      return res.status(400).json({
        ok: false,
        mensaje: "tipo, titulo y fuente son obligatorios"
      });
    }

    if (!TIPOS_VALIDOS.includes(tipo)) {
      return res.status(400).json({
        ok: false,
        mensaje: "Tipo inválido. Usa VIDEOJUEGO, PELICULA o SERIE"
      });
    }

    const contenidoGuardado = await guardarEnCatalogoCentral({
      tipo,
      titulo,
      descripcion,
      imagen_url,
      fuente,
      id_origen,
      fecha_estreno,
      rating
    });

    res.status(201).json({
      ok: true,
      mensaje: "Contenido guardado en base central",
      data: contenidoGuardado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al guardar en catálogo central",
      error: error.message
    });
  }
}

export async function borrarContenidoCentral(req, res) {
  try {
    const { id } = req.params;

    const eliminado = await eliminarDelCatalogo(id);

    if (!eliminado) {
      return res.status(404).json({
        ok: false,
        mensaje: "Contenido no encontrado"
      });
    }

    res.json({
      ok: true,
      mensaje: "Contenido eliminado de la base central"
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al eliminar contenido",
      error: error.message
    });
  }
}
export async function obtenerContenidoPorOrigen(req, res) {
  try {
    const { tipo, fuente, id_origen } = req.query;

    if (!tipo || !fuente || !id_origen) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debes enviar tipo, fuente e id_origen"
      });
    }

    const contenido = await buscarPorOrigen(tipo, fuente, id_origen);

    if (!contenido) {
      return res.status(404).json({
        ok: false,
        mensaje: "Contenido no encontrado por origen"
      });
    }

    res.json({
      ok: true,
      data: contenido
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al buscar contenido por origen",
      error: error.message
    });
  }
}

export async function borrarContenidoPorOrigen(req, res) {
  try {
    const { tipo, fuente, id_origen } = req.query;

    if (!tipo || !fuente || !id_origen) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debes enviar tipo, fuente e id_origen"
      });
    }

    const eliminado = await eliminarPorOrigen(tipo, fuente, id_origen);

    if (!eliminado) {
      return res.status(404).json({
        ok: false,
        mensaje: "Contenido no encontrado en base central"
      });
    }

    res.json({
      ok: true,
      mensaje: "Contenido eliminado de base central por origen"
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al eliminar contenido por origen",
      error: error.message
    });
  }
}