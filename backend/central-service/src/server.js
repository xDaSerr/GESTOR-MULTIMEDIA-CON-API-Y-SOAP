import dotenv from "dotenv";
import app from "./app.js";
import { probarConexion } from "./config/db.js";

dotenv.config();

const PORT = process.env.PORT || 4003;

async function iniciarServidor() {
  await probarConexion();

  app.listen(PORT, () => {
    console.log(`Central Service corriendo en http://localhost:${PORT}`);
  });
}

iniciarServidor();