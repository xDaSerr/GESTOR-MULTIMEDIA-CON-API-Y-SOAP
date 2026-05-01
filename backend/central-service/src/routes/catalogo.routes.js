import { Router } from "express";

import {
  listarContenidoCentral,
  buscarContenidoCentral,
  obtenerContenidoCentralPorId,
  guardarContenidoCentral,
  borrarContenidoCentral,
  obtenerContenidoPorOrigen,
  borrarContenidoPorOrigen
} from "../controllers/catalogo.controller.js";

const router = Router();

router.get("/", listarContenidoCentral);

router.get("/buscar", buscarContenidoCentral);

router.get("/origen", obtenerContenidoPorOrigen);

router.delete("/origen", borrarContenidoPorOrigen);

router.get("/:id", obtenerContenidoCentralPorId);

router.post("/", guardarContenidoCentral);

router.delete("/:id", borrarContenidoCentral);

export default router;