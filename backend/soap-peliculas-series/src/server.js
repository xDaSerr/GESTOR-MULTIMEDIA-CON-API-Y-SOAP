import dotenv from "dotenv";
import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import soap from "soap";

import app from "./app.js";
import { probarConexion } from "./config/db.js";
import { mediaService } from "./soap/media.service.js";

dotenv.config();

const PORT = process.env.PORT || 4002;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const wsdlPath = path.join(__dirname, "soap", "media.wsdl");
const wsdlXml = fs.readFileSync(wsdlPath, "utf8");

async function iniciarServidor() {
  await probarConexion();

  const httpServer = http.createServer(app);

  soap.listen(httpServer, "/wsdl", mediaService, wsdlXml);

  httpServer.listen(PORT, () => {
    console.log(`Servicio SOAP corriendo en http://localhost:${PORT}`);
    console.log(`WSDL disponible en http://localhost:${PORT}/wsdl?wsdl`);
  });
}

iniciarServidor();