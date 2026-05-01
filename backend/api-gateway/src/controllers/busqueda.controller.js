import { buscarEnCentral, guardarEnCentral } from "../services/centralClient.js";
import { buscarVideojuegoEnRest } from "../services/videojuegosClient.js";
import { buscarPeliculaEnSoap, buscarSerieEnSoap } from "../services/soapClient.js";

const TIPOS_VALIDOS = ["VIDEOJUEGO", "PELICULA", "SERIE"];

function formatearFechaMysql(fecha) {
  if (!fecha) {
    return null;
  }

  if (typeof fecha === "string") {
    return fecha.slice(0, 10);
  }

  return null;
}

export async function buscarContenido(req, res) {
  try {
    const { tipo, titulo } = req.query;

    if (!tipo || !titulo) {
      return res.status(400).json({
        ok: false,
        mensaje: "Debes enviar tipo y titulo"
      });
    }

    const tipoMayusculas = tipo.toUpperCase();

    if (!TIPOS_VALIDOS.includes(tipoMayusculas)) {
      return res.status(400).json({
        ok: false,
        mensaje: "Tipo inválido. Usa VIDEOJUEGO, PELICULA o SERIE"
      });
    }

    // 1. Primero buscar en la base central
    const contenidoCentral = await buscarEnCentral(tipoMayusculas, titulo);

    if (contenidoCentral) {
      return res.json({
        ok: true,
        origen: "BASE_CENTRAL",
        mensaje: "Contenido encontrado en la base central",
        data: contenidoCentral
      });
    }

    // 2. Si es videojuego, buscar en la API REST de videojuegos
    if (tipoMayusculas === "VIDEOJUEGO") {
      const videojuego = await buscarVideojuegoEnRest(titulo);

      if (!videojuego) {
        return res.status(404).json({
          ok: false,
          origen: "API_REST_VIDEOJUEGOS",
          mensaje: "Videojuego no encontrado en la API REST"
        });
      }

      const contenidoParaCentral = {
  tipo: "VIDEOJUEGO",
  titulo: videojuego.titulo,
  descripcion: videojuego.descripcion,
  imagen_url: videojuego.imagen_url,
  fuente: "API_REST_VIDEOJUEGOS",
  id_origen: String(videojuego.id),
  fecha_estreno: formatearFechaMysql(videojuego.fecha_lanzamiento),
  rating: null
};

      const contenidoGuardado = await guardarEnCentral(contenidoParaCentral);

      return res.json({
        ok: true,
        origen: "API_REST_VIDEOJUEGOS",
        mensaje: "Videojuego encontrado en API REST y guardado en base central",
        data: contenidoGuardado
      });
    }

    // 3. Si es película, buscar en SOAP
    if (tipoMayusculas === "PELICULA") {
      const pelicula = await buscarPeliculaEnSoap(titulo);

      if (!pelicula) {
        return res.status(404).json({
          ok: false,
          origen: "SOAP_PELICULAS_SERIES",
          mensaje: "Película no encontrada en SOAP"
        });
      }

      const contenidoParaCentral = {
        tipo: "PELICULA",
        titulo: pelicula.titulo,
        descripcion: pelicula.descripcion,
        imagen_url: pelicula.imagen_url,
        fuente: "SOAP_PELICULAS_SERIES",
        id_origen: String(pelicula.id),
        fecha_estreno: fechaDesdeAnio(pelicula.anio),
        rating: pelicula.rating
      };

      const contenidoGuardado = await guardarEnCentral(contenidoParaCentral);

      return res.json({
        ok: true,
        origen: "SOAP_PELICULAS_SERIES",
        mensaje: "Película encontrada en SOAP y guardada en base central",
        data: contenidoGuardado
      });
    }

    // 4. Si es serie, buscar en SOAP
    if (tipoMayusculas === "SERIE") {
      const serie = await buscarSerieEnSoap(titulo);

      if (!serie) {
        return res.status(404).json({
          ok: false,
          origen: "SOAP_PELICULAS_SERIES",
          mensaje: "Serie no encontrada en SOAP"
        });
      }

      const contenidoParaCentral = {
        tipo: "SERIE",
        titulo: serie.titulo,
        descripcion: serie.descripcion,
        imagen_url: serie.imagen_url,
        fuente: "SOAP_PELICULAS_SERIES",
        id_origen: String(serie.id),
        fecha_estreno: fechaDesdeAnio(serie.anio_inicio),
        rating: serie.rating
      };

      const contenidoGuardado = await guardarEnCentral(contenidoParaCentral);

      return res.json({
        ok: true,
        origen: "SOAP_PELICULAS_SERIES",
        mensaje: "Serie encontrada en SOAP y guardada en base central",
        data: contenidoGuardado
      });
    }
  } catch (error) {
    res.status(500).json({
      ok: false,
      mensaje: "Error en API Gateway",
      error: error.message
    });
  }
}