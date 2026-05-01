import {
  listarPeliculas,
  buscarPeliculaPorTitulo,
  crearPelicula,
  actualizarPelicula,
  eliminarPelicula
} from "../repositories/peliculas.repository.js";

import {
  listarSeries,
  buscarSeriePorTitulo,
  crearSerie,
  actualizarSerie,
  eliminarSerie
} from "../repositories/series.repository.js";

import {
  obtenerDatosPeliculaTmdb,
  obtenerDatosSerieTmdb
} from "../services/tmdb.service.js";

function texto(valor) {
  return valor === null || valor === undefined ? "" : String(valor);
}

function numero(valor) {
  return valor === null || valor === undefined ? 0 : Number(valor);
}

export const mediaService = {
  MediaService: {
    MediaPort: {
      listarPeliculas: async function (args, callback) {
        try {
          const peliculas = await listarPeliculas();

          callback(null, {
            ok: true,
            mensaje: "Películas obtenidas correctamente",
            dataJson: JSON.stringify(peliculas)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al listar películas: " + error.message,
            dataJson: "[]"
          });
        }
      },

      buscarPelicula: async function (args, callback) {
        try {
          const pelicula = await buscarPeliculaPorTitulo(args.titulo);

          if (!pelicula) {
            return callback(null, {
              ok: false,
              mensaje: "Película no encontrada",
              id: 0,
              titulo: "",
              descripcion: "",
              genero: "",
              director: "",
              anio: 0,
              duracion_minutos: 0,
              imagen_url: "",
              rating: 0
            });
          }

          callback(null, {
            ok: true,
            mensaje: "Película encontrada",
            id: numero(pelicula.id),
            titulo: texto(pelicula.titulo),
            descripcion: texto(pelicula.descripcion),
            genero: texto(pelicula.genero),
            director: texto(pelicula.director),
            anio: numero(pelicula.anio),
            duracion_minutos: numero(pelicula.duracion_minutos),
            imagen_url: texto(pelicula.imagen_url),
            rating: numero(pelicula.rating)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al buscar película: " + error.message,
            id: 0,
            titulo: "",
            descripcion: "",
            genero: "",
            director: "",
            anio: 0,
            duracion_minutos: 0,
            imagen_url: "",
            rating: 0
          });
        }
      },

      crearPelicula: async function (args, callback) {
        try {
          if (!args.titulo) {
            return callback(null, {
              ok: false,
              mensaje: "El título de la película es obligatorio",
              id: 0
            });
          }

          const datosTmdb = await obtenerDatosPeliculaTmdb(args.titulo);

          const datosPelicula = {
            titulo: args.titulo,
            descripcion: args.descripcion || datosTmdb?.descripcion,
            genero: datosTmdb?.genero,
            director: datosTmdb?.director,
            anio: datosTmdb?.anio,
            duracion_minutos: datosTmdb?.duracion_minutos,
            imagen_url: datosTmdb?.imagen_url,
            rating: datosTmdb?.rating
          };

          const pelicula = await crearPelicula(datosPelicula);

          callback(null, {
            ok: true,
            mensaje: "Película creada correctamente con datos de TMDB",
            id: numero(pelicula.id)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al crear película: " + error.message,
            id: 0
          });
        }
      },

      actualizarPelicula: async function (args, callback) {
        try {
          if (!args.id) {
            return callback(null, {
              ok: false,
              mensaje: "El id de la película es obligatorio",
              id: 0
            });
          }

          let datosActualizados = { ...args };

          if (args.titulo) {
            const datosTmdb = await obtenerDatosPeliculaTmdb(args.titulo);

            datosActualizados = {
              ...args,
              descripcion: args.descripcion || datosTmdb?.descripcion,
              genero: datosTmdb?.genero,
              director: datosTmdb?.director,
              anio: datosTmdb?.anio,
              duracion_minutos: datosTmdb?.duracion_minutos,
              imagen_url: datosTmdb?.imagen_url,
              rating: datosTmdb?.rating
            };
          }

          const pelicula = await actualizarPelicula(args.id, datosActualizados);

          if (!pelicula) {
            return callback(null, {
              ok: false,
              mensaje: "Película no encontrada",
              id: 0
            });
          }

          callback(null, {
            ok: true,
            mensaje: "Película actualizada correctamente",
            id: numero(pelicula.id)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al actualizar película: " + error.message,
            id: 0
          });
        }
      },

      eliminarPelicula: async function (args, callback) {
        try {
          if (!args.id) {
            return callback(null, {
              ok: false,
              mensaje: "El id de la película es obligatorio",
              id: 0
            });
          }

          const eliminado = await eliminarPelicula(args.id);

          if (!eliminado) {
            return callback(null, {
              ok: false,
              mensaje: "Película no encontrada",
              id: 0
            });
          }

          callback(null, {
            ok: true,
            mensaje: "Película eliminada correctamente",
            id: numero(args.id)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al eliminar película: " + error.message,
            id: 0
          });
        }
      },

      listarSeries: async function (args, callback) {
        try {
          const series = await listarSeries();

          callback(null, {
            ok: true,
            mensaje: "Series obtenidas correctamente",
            dataJson: JSON.stringify(series)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al listar series: " + error.message,
            dataJson: "[]"
          });
        }
      },

      buscarSerie: async function (args, callback) {
        try {
          const serie = await buscarSeriePorTitulo(args.titulo);

          if (!serie) {
            return callback(null, {
              ok: false,
              mensaje: "Serie no encontrada",
              id: 0,
              titulo: "",
              descripcion: "",
              genero: "",
              temporadas: 0,
              capitulos: 0,
              anio_inicio: 0,
              anio_fin: 0,
              imagen_url: "",
              rating: 0
            });
          }

          callback(null, {
            ok: true,
            mensaje: "Serie encontrada",
            id: numero(serie.id),
            titulo: texto(serie.titulo),
            descripcion: texto(serie.descripcion),
            genero: texto(serie.genero),
            temporadas: numero(serie.temporadas),
            capitulos: numero(serie.capitulos),
            anio_inicio: numero(serie.anio_inicio),
            anio_fin: numero(serie.anio_fin),
            imagen_url: texto(serie.imagen_url),
            rating: numero(serie.rating)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al buscar serie: " + error.message,
            id: 0,
            titulo: "",
            descripcion: "",
            genero: "",
            temporadas: 0,
            capitulos: 0,
            anio_inicio: 0,
            anio_fin: 0,
            imagen_url: "",
            rating: 0
          });
        }
      },

      crearSerie: async function (args, callback) {
        try {
          if (!args.titulo) {
            return callback(null, {
              ok: false,
              mensaje: "El título de la serie es obligatorio",
              id: 0
            });
          }

          const datosTmdb = await obtenerDatosSerieTmdb(args.titulo);

          const datosSerie = {
            titulo: args.titulo,
            descripcion: args.descripcion || datosTmdb?.descripcion,
            genero: datosTmdb?.genero,
            temporadas: datosTmdb?.temporadas,
            capitulos: datosTmdb?.capitulos,
            anio_inicio: datosTmdb?.anio_inicio,
            anio_fin: datosTmdb?.anio_fin,
            imagen_url: datosTmdb?.imagen_url,
            rating: datosTmdb?.rating
          };

          const serie = await crearSerie(datosSerie);

          callback(null, {
            ok: true,
            mensaje: "Serie creada correctamente con datos de TMDB",
            id: numero(serie.id)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al crear serie: " + error.message,
            id: 0
          });
        }
      },

      actualizarSerie: async function (args, callback) {
        try {
          if (!args.id) {
            return callback(null, {
              ok: false,
              mensaje: "El id de la serie es obligatorio",
              id: 0
            });
          }

          let datosActualizados = { ...args };

          if (args.titulo) {
            const datosTmdb = await obtenerDatosSerieTmdb(args.titulo);

            datosActualizados = {
              ...args,
              descripcion: args.descripcion || datosTmdb?.descripcion,
              genero: datosTmdb?.genero,
              temporadas: datosTmdb?.temporadas,
              capitulos: datosTmdb?.capitulos,
              anio_inicio: datosTmdb?.anio_inicio,
              anio_fin: datosTmdb?.anio_fin,
              imagen_url: datosTmdb?.imagen_url,
              rating: datosTmdb?.rating
            };
          }

          const serie = await actualizarSerie(args.id, datosActualizados);

          if (!serie) {
            return callback(null, {
              ok: false,
              mensaje: "Serie no encontrada",
              id: 0
            });
          }

          callback(null, {
            ok: true,
            mensaje: "Serie actualizada correctamente",
            id: numero(serie.id)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al actualizar serie: " + error.message,
            id: 0
          });
        }
      },

      eliminarSerie: async function (args, callback) {
        try {
          if (!args.id) {
            return callback(null, {
              ok: false,
              mensaje: "El id de la serie es obligatorio",
              id: 0
            });
          }

          const eliminado = await eliminarSerie(args.id);

          if (!eliminado) {
            return callback(null, {
              ok: false,
              mensaje: "Serie no encontrada",
              id: 0
            });
          }

          callback(null, {
            ok: true,
            mensaje: "Serie eliminada correctamente",
            id: numero(args.id)
          });
        } catch (error) {
          callback(null, {
            ok: false,
            mensaje: "Error al eliminar serie: " + error.message,
            id: 0
          });
        }
      }
    }
  }
};