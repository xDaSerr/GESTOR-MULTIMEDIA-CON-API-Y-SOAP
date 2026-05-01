import express from "express";
import cors from "cors";
import catalogoRoutes from "./routes/catalogo.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    mensaje: "Central Service funcionando"
  });
});

app.use("/api/catalogo", catalogoRoutes);

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: "Ruta no encontrada"
  });
});

export default app;