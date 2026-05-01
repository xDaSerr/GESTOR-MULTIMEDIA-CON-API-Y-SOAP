import express from "express";
import cors from "cors";

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    mensaje: "Servicio SOAP de películas y series funcionando",
    wsdl: "http://localhost:4002/wsdl?wsdl"
  });
});

export default app;