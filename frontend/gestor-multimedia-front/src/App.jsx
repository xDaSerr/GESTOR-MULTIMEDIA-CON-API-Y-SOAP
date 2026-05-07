import { useEffect, useState } from "react";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;
const RAWG_KEY = import.meta.env.VITE_RAWG_KEY;

const valoresIniciales = {
  titulo: "",
  descripcion: "",
  genero: "",
  rating: "",
  plataforma: "",
  fecha_lanzamiento: "",
  desarrollador: "",
  imagen_url: ""
};

function App() {
  const [tipo, setTipo] = useState("VIDEOJUEGO");
  const [contenido, setContenido] = useState([]);
  const [formulario, setFormulario] = useState(valoresIniciales);
  const [editandoId, setEditandoId] = useState(null);
  const [busqueda, setBusqueda] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const rutaPorTipo = {
    VIDEOJUEGO: "videojuegos",
    PELICULA: "peliculas",
    SERIE: "series"
  };

  async function listarContenido() {
    try {
      setCargando(true);
      setMensaje("");

      const ruta = rutaPorTipo[tipo];
      const response = await fetch(`${API_URL}/api/${ruta}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.mensaje || "Error al listar contenido");
      }

      setContenido(data.data || []);
    } catch (error) {
      setMensaje("Error al cargar contenido: " + error.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    listarContenido();
    limpiarFormulario();
    setBusqueda("");
  }, [tipo]);

  function manejarCambio(e) {
    const { name, value } = e.target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  }

  function limpiarFormulario() {
    setFormulario(valoresIniciales);
    setEditandoId(null);
  }

  async function buscarDatosVideojuegoRAWG(titulo) {
    if (!RAWG_KEY) {
      throw new Error("Falta configurar VITE_RAWG_KEY en el archivo .env del frontend");
    }

    const response = await fetch(
      `https://api.rawg.io/api/games?key=${RAWG_KEY}&search=${encodeURIComponent(titulo)}&page_size=1`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error("Error al consultar RAWG");
    }

    const juego = data.results?.[0];

    if (!juego) {
      throw new Error("No se encontró el videojuego en RAWG");
    }

    let detalles = {};

    if (juego.slug) {
      const detallesResponse = await fetch(
        `https://api.rawg.io/api/games/${juego.slug}?key=${RAWG_KEY}`
      );

      detalles = await detallesResponse.json();
    }

    return {
      titulo: juego.name || titulo,
      descripcion: detalles.description_raw || "Sin descripción",
      genero: juego.genres?.[0]?.name || "Sin género",
      plataforma: juego.platforms?.[0]?.platform?.name || "Sin plataforma",
      fecha_lanzamiento: juego.released || null,
      desarrollador: detalles.developers?.[0]?.name || "Sin desarrollador",
      rating: juego.rating || null,
      imagen_url: juego.background_image || ""
    };
  }

  async function prepararPayload() {
    if (tipo === "VIDEOJUEGO") {
      const datosRAWG = await buscarDatosVideojuegoRAWG(formulario.titulo);

      return {
        titulo: datosRAWG.titulo,
        descripcion: datosRAWG.descripcion,
        genero: datosRAWG.genero,
        rating: datosRAWG.rating,
        plataforma: datosRAWG.plataforma,
        fecha_lanzamiento: datosRAWG.fecha_lanzamiento,
        desarrollador: datosRAWG.desarrollador,
        imagen_url: datosRAWG.imagen_url
      };
    }

    if (tipo === "PELICULA") {
      return {
        titulo: formulario.titulo,
        descripcion: formulario.descripcion
      };
    }

    if (tipo === "SERIE") {
      return {
        titulo: formulario.titulo,
        descripcion: formulario.descripcion
      };
    }
  }

  async function guardarContenido(e) {
    e.preventDefault();

    if (!formulario.titulo.trim()) {
      setMensaje("El título es obligatorio");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const ruta = rutaPorTipo[tipo];
      const payload = await prepararPayload();

      const url = editandoId
        ? `${API_URL}/api/${ruta}/${editandoId}`
        : `${API_URL}/api/${ruta}`;

      const metodo = editandoId ? "PUT" : "POST";

      const response = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.mensaje || "Error al guardar contenido");
      }

      setMensaje(
        editandoId
          ? "Contenido actualizado correctamente"
          : "Contenido agregado correctamente"
      );

      limpiarFormulario();
      listarContenido();
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  }

  function editarContenido(item) {
    setEditandoId(item.id);

    setFormulario({
      titulo: item.titulo || "",
      descripcion: item.descripcion || "",
      genero: item.genero || "",
      rating: item.rating || "",
      plataforma: item.plataforma || "",
      fecha_lanzamiento: item.fecha_lanzamiento
        ? String(item.fecha_lanzamiento).slice(0, 10)
        : "",
      desarrollador: item.desarrollador || "",
      imagen_url: item.imagen_url || ""
    });
  }

  async function eliminarContenido(id) {
    const confirmar = confirm("¿Seguro que quieres eliminar este registro?");

    if (!confirmar) {
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const ruta = rutaPorTipo[tipo];

      const response = await fetch(`${API_URL}/api/${ruta}/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.mensaje || "Error al eliminar contenido");
      }

      setMensaje("Contenido eliminado correctamente");
      listarContenido();
    } catch (error) {
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  }

  async function buscarContenido(e) {
    e.preventDefault();

    if (!busqueda.trim()) {
      listarContenido();
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const response = await fetch(
        `${API_URL}/api/buscar?tipo=${tipo}&titulo=${encodeURIComponent(busqueda)}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.mensaje || "No se encontró contenido");
      }

      setContenido([data.data]);
      setMensaje(`Resultado obtenido desde: ${data.origen}`);
    } catch (error) {
      setContenido([]);
      setMensaje(error.message);
    } finally {
      setCargando(false);
    }
  }

  function resumirDescripcion(texto, limite = 150) {
    if (!texto) {
      return "Sin descripción";
    }

    if (texto.length <= limite) {
      return texto;
    }

    return texto.slice(0, limite).trim() + "...";
  }

  function cambiarTipo(nuevoTipo) {
    setTipo(nuevoTipo);
  }

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="tag">Gestor multimedia</p>
          <h1>Videojuegos, películas y series</h1>
        </div>
      </section>

      <section className="panel">
        <div className="tabs">
          <button
            className={tipo === "VIDEOJUEGO" ? "activo" : ""}
            onClick={() => cambiarTipo("VIDEOJUEGO")}
          >
            Videojuegos
          </button>

          <button
            className={tipo === "PELICULA" ? "activo" : ""}
            onClick={() => cambiarTipo("PELICULA")}
          >
            Películas
          </button>

          <button
            className={tipo === "SERIE" ? "activo" : ""}
            onClick={() => cambiarTipo("SERIE")}
          >
            Series
          </button>
        </div>

        <form className="buscador" onSubmit={buscarContenido}>
          <input
            type="text"
            placeholder={`Buscar ${tipo.toLowerCase()} por título`}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <button type="submit">Buscar</button>

          <button type="button" onClick={listarContenido}>
            Listar todo
          </button>
        </form>

        {mensaje && <p className="mensaje">{mensaje}</p>}
      </section>

      <section className="grid-principal">
        <form className="formulario" onSubmit={guardarContenido}>
          <h2>{editandoId ? "Actualizar contenido" : "Agregar contenido"}</h2>

          <label>Título</label>
          <input
            name="titulo"
            value={formulario.titulo}
            onChange={manejarCambio}
            placeholder={
              tipo === "VIDEOJUEGO"
                ? "Ejemplo: Cyberpunk 2077"
                : tipo === "PELICULA"
                ? "Ejemplo: Superman"
                : "Ejemplo: The Boys"
            }
          />

          {tipo === "VIDEOJUEGO" && (
            <p className="nota-form">
              Solo escribe el nombre del videojuego. Los datos como imagen,
              descripción, género, plataforma, fecha de lanzamiento, desarrollador
              y rating se completan automáticamente con RAWG.
            </p>
          )}

          {tipo !== "VIDEOJUEGO" && (
            <>
              <label>Descripción</label>
              <textarea
                name="descripcion"
                value={formulario.descripcion}
                onChange={manejarCambio}
                placeholder="Descripción opcional. Si la dejas vacía, se puede tomar de TMDB"
              />

              <p className="nota-form">
                Los datos como imagen, género, año, duración, temporadas, capítulos
                y rating se completan automáticamente con TMDB.
              </p>
            </>
          )}

          <div className="acciones-form">
            <button type="submit" disabled={cargando}>
              {editandoId ? "Actualizar" : "Agregar"}
            </button>

            {editandoId && (
              <button
                type="button"
                className="secundario"
                onClick={limpiarFormulario}
              >
                Cancelar
              </button>
            )}
          </div>
        </form>

        <section className="lista">
          <h2>Contenido registrado</h2>

          {cargando && <p>Cargando...</p>}

          {!cargando && contenido.length === 0 && (
            <p>No hay contenido para mostrar.</p>
          )}

          <div className="cards">
            {contenido.map((item) => (
              <article className="card" key={`${tipo}-${item.id}`}>
                <div className={`imagen ${tipo !== "VIDEOJUEGO" ? "imagen-poster" : ""}`}>
                  {item.imagen_url ? (
                    <img src={item.imagen_url} alt={item.titulo} />
                  ) : (
                    <span>Sin imagen</span>
                  )}
                </div>

                <div className="card-info">
                  <h3>{item.titulo}</h3>

                  <p>{resumirDescripcion(item.descripcion, 150)}</p>

                  {item.genero && <small>Género: {item.genero}</small>}

                  {item.plataforma && (
                    <small>Plataforma: {item.plataforma}</small>
                  )}

                  {item.desarrollador && (
                    <small>Desarrollador: {item.desarrollador}</small>
                  )}

                  {item.fecha_lanzamiento && (
                    <small>
                      Lanzamiento: {String(item.fecha_lanzamiento).slice(0, 10)}
                    </small>
                  )}

                  {item.director && <small>Director: {item.director}</small>}

                  {item.anio && <small>Año: {item.anio}</small>}

                  {item.duracion_minutos && (
                    <small>Duración: {item.duracion_minutos} min</small>
                  )}

                  {item.temporadas && (
                    <small>Temporadas: {item.temporadas}</small>
                  )}

                  {item.capitulos && <small>Capítulos: {item.capitulos}</small>}

                  {item.anio_inicio && (
                    <small>Año inicio: {item.anio_inicio}</small>
                  )}

                  {item.anio_fin && <small>Año fin: {item.anio_fin}</small>}

                  {item.rating && <small>Rating: {item.rating}</small>}

                  <div className="card-actions">
                    <button onClick={() => editarContenido(item)}>Editar</button>

                    <button
                      className="danger"
                      onClick={() => eliminarContenido(item.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;