import express from "express";
import cors from "cors";

import busquedaRoutes from "./routes/busqueda.routes.js";
import videojuegosRoutes from "./routes/videojuegos.routes.js";
import peliculasRoutes from "./routes/peliculas.routes.js";
import seriesRoutes from "./routes/series.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    ok: true,
    mensaje: "API Gateway funcionando"
  });
});

app.use("/api", busquedaRoutes);

app.use("/api/videojuegos", videojuegosRoutes);

app.use("/api/peliculas", peliculasRoutes);

app.use("/api/series", seriesRoutes);

app.use((req, res) => {
  res.status(404).json({
    ok: false,
    mensaje: "Ruta no encontrada"
  });
});

export default app;