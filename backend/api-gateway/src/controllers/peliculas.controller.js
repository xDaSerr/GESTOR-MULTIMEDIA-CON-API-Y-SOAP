import {
  listarPeliculasEnSoap,
  buscarPeliculaEnSoap,
  crearPeliculaEnSoap,
  actualizarPeliculaEnSoap,
  eliminarPeliculaEnSoap,
  obtenerPeliculaPorIdEnSoap
} from "../services/soapClient.js";

import {
  guardarEnCentral,
  eliminarEnCentralPorOrigen
} from "../services/centralClient.js";

function fechaDesdeAnio(anio) {
  if (!anio || Number(anio) === 0) {
    return null;
  }

  return `${anio}-01-01`;
}

function mapPeliculaCentral(pelicula) {
  return {
    tipo: "PELICULA",
    titulo: pelicula.titulo,
    descripcion: pelicula.descripcion,
    imagen_url: pelicula.imagen_url,
    fuente: "SOAP_PELICULAS_SERIES",
    id_origen: String(pelicula.id),
    fecha_estreno: fechaDesdeAnio(pelicula.anio),
    rating: pelicula.rating
  };
}

export async function listarPeliculas(req, res) {
  try {
    const data = await listarPeliculasEnSoap();

    res.json({
      ok: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al listar películas desde gateway",
      error: error.message
    });
  }
}

export async function obtenerPelicula(req, res) {
  try {
    const pelicula = await obtenerPeliculaPorIdEnSoap(req.params.id);

    if (!pelicula) {
      return res.status(404).json({
        ok: false,
        mensaje: "Película no encontrada"
      });
    }

    res.json({
      ok: true,
      data: pelicula
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al obtener película desde gateway",
      error: error.message
    });
  }
}

export async function buscarPelicula(req, res) {
  try {
    const { titulo } = req.query;

    if (!titulo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debes enviar titulo"
      });
    }

    const pelicula = await buscarPeliculaEnSoap(titulo);

    if (!pelicula) {
      return res.status(404).json({
        ok: false,
        mensaje: "Película no encontrada"
      });
    }

    res.json({
      ok: true,
      data: pelicula
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al buscar película desde gateway",
      error: error.message
    });
  }
}

export async function crearPelicula(req, res) {
  try {
    const resultado = await crearPeliculaEnSoap(req.body);

    if (!resultado.ok) {
      return res.status(400).json(resultado);
    }

    const pelicula = await buscarPeliculaEnSoap(req.body.titulo);

    if (pelicula) {
      await guardarEnCentral(mapPeliculaCentral(pelicula));
    }

    res.status(201).json({
      ok: true,
      mensaje: "Película creada y sincronizada con central",
      id: resultado.id,
      data: pelicula
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al crear película desde gateway",
      error: error.message
    });
  }
}

export async function actualizarPelicula(req, res) {
  try {
    const resultado = await actualizarPeliculaEnSoap(req.params.id, req.body);

    if (!resultado.ok) {
      return res.status(404).json(resultado);
    }

    const pelicula = await obtenerPeliculaPorIdEnSoap(req.params.id);

    if (pelicula) {
      await guardarEnCentral(mapPeliculaCentral(pelicula));
    }

    res.json({
      ok: true,
      mensaje: "Película actualizada y sincronizada con central",
      data: pelicula
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al actualizar película desde gateway",
      error: error.message
    });
  }
}

export async function eliminarPelicula(req, res) {
  try {
    const resultado = await eliminarPeliculaEnSoap(req.params.id);

    if (!resultado.ok) {
      return res.status(404).json(resultado);
    }

    await eliminarEnCentralPorOrigen(
      "PELICULA",
      "SOAP_PELICULAS_SERIES",
      req.params.id
    );

    res.json({
      ok: true,
      mensaje: "Película eliminada y removida de central"
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al eliminar película desde gateway",
      error: error.message
    });
  }
}