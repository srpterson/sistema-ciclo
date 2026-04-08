import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import studentRoutes from "./routes/studentRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import classRoutes from "./routes/classRoutes.js";
import studentClassRoutes from "./routes/studentClassRoutes.js";
import { authMiddleware } from "./middlewares/authMiddleware.js";
import { requireGestao } from "./middlewares/roleMiddleware.js";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({ mensagem: "API do Sistema Ciclo funcionando!" });
});

app.use("/auth", authRoutes);
app.use("/students", studentRoutes);
app.use("/classes", classRoutes);
app.use("/student-class", studentClassRoutes);

app.get("/protegido", authMiddleware, (req, res) => {
  res.json({
    message: "Você acessou uma rota protegida",
    user: req.user
  });
});

app.get("/gestao", authMiddleware, requireGestao, (req, res) => {
  res.json({
    message: "Área exclusiva da gestão"
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});