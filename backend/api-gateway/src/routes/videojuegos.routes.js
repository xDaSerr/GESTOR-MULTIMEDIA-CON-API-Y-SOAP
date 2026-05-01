import { Router } from "express";

import {
  listarVideojuegos,
  obtenerVideojuego,
  crearVideojuego,
  actualizarVideojuego,
  eliminarVideojuego
} from "../controllers/videojuegos.controller.js";

const router = Router();

router.get("/", listarVideojuegos);

router.get("/:id", obtenerVideojuego);

router.post("/", crearVideojuego);

router.put("/:id", actualizarVideojuego);

router.delete("/:id", eliminarVideojuego);

export default router;