import soap from "soap";
import dotenv from "dotenv";

dotenv.config();

const SOAP_WSDL_URL = process.env.SOAP_WSDL_URL;

async function crearClienteSoap() {
  return await soap.createClientAsync(SOAP_WSDL_URL);
}

function parsearJsonSeguro(dataJson) {
  try {
    return JSON.parse(dataJson || "[]");
  } catch {
    return [];
  }
}

export async function listarPeliculasEnSoap() {
  const client = await crearClienteSoap();
  const [resultado] = await client.listarPeliculasAsync({});
  return parsearJsonSeguro(resultado.dataJson);
}

export async function buscarPeliculaEnSoap(titulo) {
  const client = await crearClienteSoap();
  const [resultado] = await client.buscarPeliculaAsync({ titulo });

  if (!resultado || resultado.ok === false || Number(resultado.id) === 0) {
    return null;
  }

  return resultado;
}

export async function crearPeliculaEnSoap(data) {
  const client = await crearClienteSoap();
  const [resultado] = await client.crearPeliculaAsync(data);
  return resultado;
}

export async function actualizarPeliculaEnSoap(id, data) {
  const client = await crearClienteSoap();

  const [resultado] = await client.actualizarPeliculaAsync({
    id,
    ...data
  });

  return resultado;
}

export async function eliminarPeliculaEnSoap(id) {
  const client = await crearClienteSoap();
  const [resultado] = await client.eliminarPeliculaAsync({ id });
  return resultado;
}

export async function obtenerPeliculaPorIdEnSoap(id) {
  const peliculas = await listarPeliculasEnSoap();
  return peliculas.find((pelicula) => Number(pelicula.id) === Number(id)) || null;
}

export async function listarSeriesEnSoap() {
  const client = await crearClienteSoap();
  const [resultado] = await client.listarSeriesAsync({});
  return parsearJsonSeguro(resultado.dataJson);
}

export async function buscarSerieEnSoap(titulo) {
  const client = await crearClienteSoap();
  const [resultado] = await client.buscarSerieAsync({ titulo });

  if (!resultado || resultado.ok === false || Number(resultado.id) === 0) {
    return null;
  }

  return resultado;
}

export async function crearSerieEnSoap(data) {
  const client = await crearClienteSoap();
  const [resultado] = await client.crearSerieAsync(data);
  return resultado;
}

export async function actualizarSerieEnSoap(id, data) {
  const client = await crearClienteSoap();

  const [resultado] = await client.actualizarSerieAsync({
    id,
    ...data
  });

  return resultado;
}

export async function eliminarSerieEnSoap(id) {
  const client = await crearClienteSoap();
  const [resultado] = await client.eliminarSerieAsync({ id });
  return resultado;
}

export async function obtenerSeriePorIdEnSoap(id) {
  const series = await listarSeriesEnSoap();
  return series.find((serie) => Number(serie.id) === Number(id)) || null;
}