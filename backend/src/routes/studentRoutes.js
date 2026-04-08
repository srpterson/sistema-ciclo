import { Router } from "express";
import { createStudent, listStudents } from "../controllers/studentController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireGestao } from "../middlewares/roleMiddleware.js";

const router = Router();

router.post("/", authMiddleware, requireGestao, createStudent);
router.get("/", authMiddleware, requireGestao, listStudents);

export default router;