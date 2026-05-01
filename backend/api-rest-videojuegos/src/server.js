import dotenv from "dotenv";
import app from "./app.js";
import { probarConexion } from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 4001;

async function iniciarServidor() {
  await probarConexion();

  app.listen(PORT, () => {
    console.log(`API REST de videojuegos corriendo en http://localhost:${PORT}`);
  });
}

iniciarServidor();