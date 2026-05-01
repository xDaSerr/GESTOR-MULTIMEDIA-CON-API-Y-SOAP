import { Router } from "express";

import {
  listarVideojuegos,
  obtenerVideojuego,
  buscarVideojuego,
  crearNuevoVideojuego,
  editarVideojuego,
  borrarVideojuego
} from "../controllers/videojuegos.controller.js";

const router = Router();

router.get("/", listarVideojuegos);

router.get("/buscar", buscarVideojuego);

router.get("/:id", obtenerVideojuego);

router.post("/", crearNuevoVideojuego);

router.put("/:id", editarVideojuego);

router.delete("/:id", borrarVideojuego);

export default router;