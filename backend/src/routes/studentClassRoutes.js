import { Router } from "express";
import {
  linkStudentToClass,
  getStudentsByClass,
  getClassesByStudent
} from "../controllers/studentClassController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { requireGestao } from "../middlewares/roleMiddleware.js";

const router = Router();

router.post("/", authMiddleware, requireGestao, linkStudentToClass);

router.get("/class/:classId", authMiddleware, requireGestao, getStudentsByClass);

router.get("/student/:studentId", authMiddleware, requireGestao, getClassesByStudent);

export default router;