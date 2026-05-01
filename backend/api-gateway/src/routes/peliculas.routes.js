import { Router } from "express";

import {
  listarPeliculas,
  obtenerPelicula,
  buscarPelicula,
  crearPelicula,
  actualizarPelicula,
  eliminarPelicula
} from "../controllers/peliculas.controller.js";

const router = Router();

router.get("/", listarPeliculas);

router.get("/buscar", buscarPelicula);

router.get("/:id", obtenerPelicula);

router.post("/", crearPelicula);

router.put("/:id", actualizarPelicula);

router.delete("/:id", eliminarPelicula);

export default router;