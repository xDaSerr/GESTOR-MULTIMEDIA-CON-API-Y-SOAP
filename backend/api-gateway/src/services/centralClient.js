import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const CENTRAL_SERVICE_URL = process.env.CENTRAL_SERVICE_URL;

export async function buscarEnCentral(tipo, titulo) {
  try {
    const response = await axios.get(`${CENTRAL_SERVICE_URL}/api/catalogo/buscar`, {
      params: {
        tipo,
        titulo
      }
    });

    return response.data.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return null;
    }

    throw new Error("Error consultando el servicio central: " + error.message);
  }
}

export async function guardarEnCentral(contenido) {
  try {
    const response = await axios.post(`${CENTRAL_SERVICE_URL}/api/catalogo`, contenido);
    return response.data.data;
  } catch (error) {
    console.error("Error central:", error.response?.data || error.message);

    throw new Error(
      "Error guardando en el servicio central: " +
      (error.response?.data?.error || error.response?.data?.mensaje || error.message)
    );
  }
}

export async function eliminarEnCentralPorOrigen(tipo, fuente, id_origen) {
  try {
    const response = await axios.delete(`${CENTRAL_SERVICE_URL}/api/catalogo/origen`, {
      params: {
        tipo,
        fuente,
        id_origen
      }
    });

    return response.data;
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return null;
    }

    throw new Error("Error eliminando en el servicio central: " + error.message);
  }
}