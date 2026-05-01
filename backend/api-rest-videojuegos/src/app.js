import express from "express";
import cors from "cors";
import videojuegosRoutes from "./routes/videojuegos.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    mensaje: "API REST de videojuegos funcionando"
  });
});

app.use("/api/videojuegos", videojuegosRoutes);

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: "Ruta no encontrada"
  });
});

export default app;