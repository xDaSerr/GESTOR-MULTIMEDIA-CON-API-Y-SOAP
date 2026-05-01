import {
  obtenerVideojuegos,
  obtenerVideojuegoPorId,
  buscarVideojuegosPorTitulo,
  crearVideojuego,
  actualizarVideojuego,
  eliminarVideojuego
} from "../repositories/videojuegos.repository.js";

import { buscarImagenVideojuegoRawg } from "../services/rawg.service.js";

export async function listarVideojuegos(req, res) {
  try {
    const videojuegos = await obtenerVideojuegos();

    res.json({
      ok: true,
      data: videojuegos
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al listar videojuegos",
      error: error.message
    });
  }
}

export async function obtenerVideojuego(req, res) {
  try {
    const { id } = req.params;

    const videojuego = await obtenerVideojuegoPorId(id);

    if (!videojuego) {
      return res.status(404).json({
        ok: false,
        mensaje: "Videojuego no encontrado"
      });
    }

    res.json({
      ok: true,
      data: videojuego
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al obtener videojuego",
      error: error.message
    });
  }
}

export async function buscarVideojuego(req, res) {
  try {
    const { titulo } = req.query;

    if (!titulo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debes enviar el título del videojuego"
      });
    }

    const resultados = await buscarVideojuegosPorTitulo(titulo);

    res.json({
      ok: true,
      data: resultados
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al buscar videojuego",
      error: error.message
    });
  }
}

export async function crearNuevoVideojuego(req, res) {
  try {
    const {
      titulo,
      descripcion,
      genero,
      plataforma,
      fecha_lanzamiento,
      desarrollador
    } = req.body;

    if (!titulo) {
      return res.status(400).json({
        ok: false,
        mensaje: "El título es obligatorio"
      });
    }

    const datosRawg = await buscarImagenVideojuegoRawg(titulo);

    const nuevoVideojuego = await crearVideojuego({
      titulo,
      descripcion,
      genero,
      plataforma,
      fecha_lanzamiento,
      desarrollador,
      imagen_url: datosRawg.imagen_url,
      rawg_id: datosRawg.rawg_id
    });

    res.status(201).json({
      ok: true,
      mensaje: "Videojuego creado correctamente con imagen obtenida desde RAWG",
      data: nuevoVideojuego
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al crear videojuego",
      error: error.message
    });
  }
}

export async function editarVideojuego(req, res) {
  try {
    const { id } = req.params;

    const videojuegoActual = await obtenerVideojuegoPorId(id);

    if (!videojuegoActual) {
      return res.status(404).json({
        ok: false,
        mensaje: "Videojuego no encontrado"
      });
    }

    const tituloFinal = req.body.titulo ?? videojuegoActual.titulo;

    let imagenFinal = videojuegoActual.imagen_url;
    let rawgIdFinal = videojuegoActual.rawg_id;

    if (req.body.titulo && req.body.titulo !== videojuegoActual.titulo) {
      const datosRawg = await buscarImagenVideojuegoRawg(tituloFinal);
      imagenFinal = datosRawg.imagen_url;
      rawgIdFinal = datosRawg.rawg_id;
    }

    const datosActualizados = {
      titulo: tituloFinal,
      descripcion: req.body.descripcion ?? videojuegoActual.descripcion,
      genero: req.body.genero ?? videojuegoActual.genero,
      plataforma: req.body.plataforma ?? videojuegoActual.plataforma,
      fecha_lanzamiento: req.body.fecha_lanzamiento ?? videojuegoActual.fecha_lanzamiento,
      desarrollador: req.body.desarrollador ?? videojuegoActual.desarrollador,
      imagen_url: imagenFinal,
      rawg_id: rawgIdFinal
    };

    const videojuegoEditado = await actualizarVideojuego(id, datosActualizados);

    res.json({
      ok: true,
      mensaje: "Videojuego actualizado correctamente",
      data: videojuegoEditado
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al actualizar videojuego",
      error: error.message
    });
  }
}

export async function borrarVideojuego(req, res) {
  try {
    const { id } = req.params;

    const eliminado = await eliminarVideojuego(id);

    if (!eliminado) {
      return res.status(404).json({
        ok: false,
        mensaje: "Videojuego no encontrado"
      });
    }

    res.json({
      ok: true,
      mensaje: "Videojuego eliminado correctamente"
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al eliminar videojuego",
      error: error.message
    });
  }
}