import prisma from "../config/prisma.js";
import { z } from "zod";

const createClassSchema = z.object({
  name: z.string().min(3, "Nome da turma é obrigatório"),
  shift: z.string().optional()
});

export async function createClass(req, res) {
  try {
    const validatedData = createClassSchema.parse(req.body);

    const { name, shift } = validatedData;

    const newClass = await prisma.class.create({
      data: {
        name,
        shift
      }
    });

    return res.status(201).json({
      message: "Turma criada com sucesso",
      class: newClass
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "Dados inválidos",
        details: error.issues
      });
    }

    console.error("Erro ao criar turma:", error);
    return res.status(500).json({
      error: "Erro interno no servidor"
    });
  }
}

export async function listClasses(req, res) {
  try {
    const classes = await prisma.class.findMany({
      orderBy: {
        createdAt: "desc"
      }
    });

    return res.status(200).json(classes);

  } catch (error) {
    console.error("Erro ao listar turmas:", error);
    return res.status(500).json({
      error: "Erro interno no servidor"
    });
  }
}