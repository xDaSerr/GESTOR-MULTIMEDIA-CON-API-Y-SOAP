import {
  listarSeriesEnSoap,
  buscarSerieEnSoap,
  crearSerieEnSoap,
  actualizarSerieEnSoap,
  eliminarSerieEnSoap,
  obtenerSeriePorIdEnSoap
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

function mapSerieCentral(serie) {
  return {
    tipo: "SERIE",
    titulo: serie.titulo,
    descripcion: serie.descripcion,
    imagen_url: serie.imagen_url,
    fuente: "SOAP_PELICULAS_SERIES",
    id_origen: String(serie.id),
    fecha_estreno: fechaDesdeAnio(serie.anio_inicio),
    rating: serie.rating
  };
}

export async function listarSeries(req, res) {
  try {
    const data = await listarSeriesEnSoap();

    res.json({
      ok: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al listar series desde gateway",
      error: error.message
    });
  }
}

export async function obtenerSerie(req, res) {
  try {
    const serie = await obtenerSeriePorIdEnSoap(req.params.id);

    if (!serie) {
      return res.status(404).json({
        ok: false,
        mensaje: "Serie no encontrada"
      });
    }

    res.json({
      ok: true,
      data: serie
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al obtener serie desde gateway",
      error: error.message
    });
  }
}

export async function buscarSerie(req, res) {
  try {
    const { titulo } = req.query;

    if (!titulo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debes enviar titulo"
      });
    }

    const serie = await buscarSerieEnSoap(titulo);

    if (!serie) {
      return res.status(404).json({
        ok: false,
        mensaje: "Serie no encontrada"
      });
    }

    res.json({
      ok: true,
      data: serie
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al buscar serie desde gateway",
      error: error.message
    });
  }
}

export async function crearSerie(req, res) {
  try {
    const resultado = await crearSerieEnSoap(req.body);

    if (!resultado.ok) {
      return res.status(400).json(resultado);
    }

    const serie = await buscarSerieEnSoap(req.body.titulo);

    if (serie) {
      await guardarEnCentral(mapSerieCentral(serie));
    }

    res.status(201).json({
      ok: true,
      mensaje: "Serie creada y sincronizada con central",
      id: resultado.id,
      data: serie
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al crear serie desde gateway",
      error: error.message
    });
  }
}

export async function actualizarSerie(req, res) {
  try {
    const resultado = await actualizarSerieEnSoap(req.params.id, req.body);

    if (!resultado.ok) {
      return res.status(404).json(resultado);
    }

    const serie = await obtenerSeriePorIdEnSoap(req.params.id);

    if (serie) {
      await guardarEnCentral(mapSerieCentral(serie));
    }

    res.json({
      ok: true,
      mensaje: "Serie actualizada y sincronizada con central",
      data: serie
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al actualizar serie desde gateway",
      error: error.message
    });
  }
}

export async function eliminarSerie(req, res) {
  try {
    const resultado = await eliminarSerieEnSoap(req.params.id);

    if (!resultado.ok) {
      return res.status(404).json(resultado);
    }

    await eliminarEnCentralPorOrigen(
      "SERIE",
      "SOAP_PELICULAS_SERIES",
      req.params.id
    );

    res.json({
      ok: true,
      mensaje: "Serie eliminada y removida de central"
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error al eliminar serie desde gateway",
      error: error.message
    });
  }
}