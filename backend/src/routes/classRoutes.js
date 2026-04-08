import { Router } from "express";
import { createClass, listClasses } from "../controllers/classController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireGestao } from "../middlewares/roleMiddleware.js";

const router = Router();

router.post("/", authMiddleware, requireGestao, createClass);
router.get("/", authMiddleware, requireGestao, listClasses);

export default router;