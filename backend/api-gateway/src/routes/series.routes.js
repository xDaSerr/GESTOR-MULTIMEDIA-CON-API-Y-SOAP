import { Router } from "express";

import {
  listarSeries,
  obtenerSerie,
  buscarSerie,
  crearSerie,
  actualizarSerie,
  eliminarSerie
} from "../controllers/series.controller.js";

const router = Router();

router.get("/", listarSeries);

router.get("/buscar", buscarSerie);

router.get("/:id", obtenerSerie);

router.post("/", crearSerie);

router.put("/:id", actualizarSerie);

router.delete("/:id", eliminarSerie);

export default router;