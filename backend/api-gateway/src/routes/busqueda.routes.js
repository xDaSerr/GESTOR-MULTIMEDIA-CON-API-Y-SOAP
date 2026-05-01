import { Router } from "express";
import { buscarContenido } from "../controllers/busqueda.controller.js";

const router = Router();

router.get("/buscar", buscarContenido);

export default router;