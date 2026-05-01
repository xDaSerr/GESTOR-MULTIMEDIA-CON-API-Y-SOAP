import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const VIDEOJUEGOS_SERVICE_URL = process.env.VIDEOJUEGOS_SERVICE_URL;

export async function listarVideojuegosRest() {
  const response = await axios.get(`${VIDEOJUEGOS_SERVICE_URL}/api/videojuegos`);
  return response.data.data;
}

export async function obtenerVideojuegoRest(id) {
  const response = await axios.get(`${VIDEOJUEGOS_SERVICE_URL}/api/videojuegos/${id}`);
  return response.data.data;
}

export async function buscarVideojuegoEnRest(titulo) {
  const response = await axios.get(`${VIDEOJUEGOS_SERVICE_URL}/api/videojuegos/buscar`, {
    params: {
      titulo
    }
  });

  const resultados = response.data.data;

  if (!resultados || resultados.length === 0) {
    return null;
  }

  return resultados[0];
}

export async function crearVideojuegoRest(data) {
  const response = await axios.post(`${VIDEOJUEGOS_SERVICE_URL}/api/videojuegos`, data);
  return response.data.data;
}

export async function actualizarVideojuegoRest(id, data) {
  const response = await axios.put(`${VIDEOJUEGOS_SERVICE_URL}/api/videojuegos/${id}`, data);
  return response.data.data;
}

export async function eliminarVideojuegoRest(id) {
  const response = await axios.delete(`${VIDEOJUEGOS_SERVICE_URL}/api/videojuegos/${id}`);
  return response.data;
}