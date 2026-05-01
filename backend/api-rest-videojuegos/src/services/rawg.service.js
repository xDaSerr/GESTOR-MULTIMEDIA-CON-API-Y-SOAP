import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const RAWG_BASE_URL = process.env.RAWG_BASE_URL;
const RAWG_API_KEY = process.env.RAWG_API_KEY;

export async function buscarImagenVideojuegoRawg(titulo) {
  try {
    if (!RAWG_API_KEY) {
      console.log("RAWG_API_KEY no está configurada en .env");
      return {
        rawg_id: null,
        imagen_url: null
      };
    }

    const response = await axios.get(`${RAWG_BASE_URL}/games`, {
      params: {
        key: RAWG_API_KEY,
        search: titulo,
        page_size: 1
      }
    });

    const resultados = response.data.results || [];

    if (resultados.length === 0) {
      return {
        rawg_id: null,
        imagen_url: null
      };
    }

    const videojuegoRawg = resultados[0];

    return {
      rawg_id: videojuegoRawg.id ? String(videojuegoRawg.id) : null,
      imagen_url: videojuegoRawg.background_image || null
    };
  } catch (error) {
    console.error("Error consultando RAWG:", error.message);

    return {
      rawg_id: null,
      imagen_url: null
    };
  }
}