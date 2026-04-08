import prisma from "../config/prisma.js";
import { z } from "zod";

const linkSchema = z.object({
  studentId: z.string(),
  classId: z.string()
});

export async function linkStudentToClass(req, res) {
  try {
    const { studentId, classId } = linkSchema.parse(req.body);

    const existing = await prisma.studentClass.findUnique({
      where: {
        studentId_classId: {
          studentId,
          classId
        }
      }
    });

    if (existing) {
      return res.status(409).json({
        error: "Aluno já está vinculado a essa turma"
      });
    }

    const link = await prisma.studentClass.create({
      data: {
        studentId,
        classId
      }
    });

    return res.status(201).json({
      message: "Aluno vinculado à turma com sucesso",
      link
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "Dados inválidos",
        details: error.issues
      });
    }

    console.error(error);
    return res.status(500).json({
      error: "Erro interno"
    });
  }
}

export async function getStudentsByClass(req, res) {
  try {
    const { classId } = req.params;

    const students = await prisma.studentClass.findMany({
      where: { classId },
      include: {
        student: {
          include: {
            user: true
          }
        }
      }
    });

    return res.json(students);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Erro interno"
    });
  }
}

export async function getClassesByStudent(req, res) {
  try {
    const { studentId } = req.params;

    const classes = await prisma.studentClass.findMany({
      where: { studentId },
      include: {
        class: true
      }
    });

    return res.json(classes);

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Erro interno"
    });
  }
}