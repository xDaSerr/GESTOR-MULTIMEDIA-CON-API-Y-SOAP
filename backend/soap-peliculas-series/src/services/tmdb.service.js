import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const TMDB_API_KEY = process.env.TMDB_API_KEY;
const TMDB_BASE_URL = process.env.TMDB_BASE_URL || "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = process.env.TMDB_IMAGE_BASE_URL || "https://image.tmdb.org/t/p/w500";

function construirUrlImagen(path) {
  if (!path) {
    return null;
  }

  return `${TMDB_IMAGE_BASE_URL}${path}`;
}

function obtenerGeneroPrincipal(generos = []) {
  if (!Array.isArray(generos) || generos.length === 0) {
    return null;
  }

  return generos.map((genero) => genero.name).join(" / ");
}

function obtenerAnio(fecha) {
  if (!fecha) {
    return null;
  }

  return Number(String(fecha).slice(0, 4));
}

function obtenerDirector(credits) {
  const crew = credits?.crew || [];
  const director = crew.find((persona) => persona.job === "Director");
  return director ? director.name : null;
}

function limpiarTituloYExtraerAnio(titulo) {
  const match = titulo.match(/\((\d{4})\)/);
  const anio = match ? Number(match[1]) : null;

  const tituloLimpio = titulo.replace(/\(\d{4}\)/, "").trim();

  return {
    tituloLimpio,
    anio
  };
}

function obtenerPrimeraImagenExtra(images) {
  const poster = images?.posters?.[0]?.file_path;
  const backdrop = images?.backdrops?.[0]?.file_path;

  return poster || backdrop || null;
}

export async function obtenerDatosPeliculaTmdb(titulo) {
  try {
    if (!TMDB_API_KEY) {
      console.log("TMDB_API_KEY no está configurada");
      return null;
    }

    const { tituloLimpio, anio } = limpiarTituloYExtraerAnio(titulo);

    const paramsBusqueda = {
      api_key: TMDB_API_KEY,
      query: tituloLimpio,
      language: "es-MX",
      page: 1,
      include_adult: false
    };

    if (anio) {
      paramsBusqueda.year = anio;
    }

    const busqueda = await axios.get(`${TMDB_BASE_URL}/search/movie`, {
      params: paramsBusqueda
    });

    const resultados = busqueda.data.results || [];

    if (resultados.length === 0) {
      console.log("TMDB no encontró película:", titulo);
      return null;
    }

    const peliculaEncontrada = resultados[0];

    const detalles = await axios.get(`${TMDB_BASE_URL}/movie/${peliculaEncontrada.id}`, {
      params: {
        api_key: TMDB_API_KEY,
        language: "es-MX",
        append_to_response: "credits,images",
        include_image_language: "es,null,en"
      }
    });

    const pelicula = detalles.data;

    const posterPath =
      pelicula.poster_path ||
      peliculaEncontrada.poster_path ||
      obtenerPrimeraImagenExtra(pelicula.images) ||
      pelicula.backdrop_path ||
      peliculaEncontrada.backdrop_path ||
      null;

    const imagenUrl = construirUrlImagen(posterPath);

    console.log("TMDB PELICULA DEBUG:", {
      tituloBuscado: titulo,
      tituloLimpio,
      tituloEncontrado: pelicula.title,
      poster_path_detalle: pelicula.poster_path,
      poster_path_busqueda: peliculaEncontrada.poster_path,
      imagen_extra: obtenerPrimeraImagenExtra(pelicula.images),
      backdrop_path: pelicula.backdrop_path,
      imagenUrl
    });

    return {
      titulo: pelicula.title || peliculaEncontrada.title || tituloLimpio,
      descripcion: pelicula.overview || peliculaEncontrada.overview || null,
      genero: obtenerGeneroPrincipal(pelicula.genres),
      director: obtenerDirector(pelicula.credits),
      anio: obtenerAnio(pelicula.release_date || peliculaEncontrada.release_date),
      duracion_minutos: pelicula.runtime || null,
      imagen_url: imagenUrl,
      rating: pelicula.vote_average ? Number(pelicula.vote_average.toFixed(1)) : null
    };
  } catch (error) {
    console.error("Error consultando TMDB película:", error.message);
    return null;
  }
}

export async function obtenerDatosSerieTmdb(titulo) {
  try {
    if (!TMDB_API_KEY) {
      console.log("TMDB_API_KEY no está configurada");
      return null;
    }

    const { tituloLimpio, anio } = limpiarTituloYExtraerAnio(titulo);

    const paramsBusqueda = {
      api_key: TMDB_API_KEY,
      query: tituloLimpio,
      language: "es-MX",
      page: 1,
      include_adult: false
    };

    if (anio) {
      paramsBusqueda.first_air_date_year = anio;
    }

    const busqueda = await axios.get(`${TMDB_BASE_URL}/search/tv`, {
      params: paramsBusqueda
    });

    const resultados = busqueda.data.results || [];

    if (resultados.length === 0) {
      console.log("TMDB no encontró serie:", titulo);
      return null;
    }

    const serieEncontrada = resultados[0];

    const detalles = await axios.get(`${TMDB_BASE_URL}/tv/${serieEncontrada.id}`, {
      params: {
        api_key: TMDB_API_KEY,
        language: "es-MX",
        append_to_response: "images",
        include_image_language: "es,null,en"
      }
    });

    const serie = detalles.data;

    const posterPath =
      serie.poster_path ||
      serieEncontrada.poster_path ||
      obtenerPrimeraImagenExtra(serie.images) ||
      serie.backdrop_path ||
      serieEncontrada.backdrop_path ||
      null;

    const imagenUrl = construirUrlImagen(posterPath);

    console.log("TMDB SERIE DEBUG:", {
      tituloBuscado: titulo,
      tituloLimpio,
      tituloEncontrado: serie.name,
      poster_path_detalle: serie.poster_path,
      poster_path_busqueda: serieEncontrada.poster_path,
      imagen_extra: obtenerPrimeraImagenExtra(serie.images),
      backdrop_path: serie.backdrop_path,
      imagenUrl
    });

    return {
      titulo: serie.name || serieEncontrada.name || tituloLimpio,
      descripcion: serie.overview || serieEncontrada.overview || null,
      genero: obtenerGeneroPrincipal(serie.genres),
      temporadas: serie.number_of_seasons || null,
      capitulos: serie.number_of_episodes || null,
      anio_inicio: obtenerAnio(serie.first_air_date || serieEncontrada.first_air_date),
      anio_fin: obtenerAnio(serie.last_air_date),
      imagen_url: imagenUrl,
      rating: serie.vote_average ? Number(serie.vote_average.toFixed(1)) : null
    };
  } catch (error) {
    console.error("Error consultando TMDB serie:", error.message);
    return null;
  }
}