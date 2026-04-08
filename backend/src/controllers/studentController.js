import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import { z } from "zod";

const createStudentSchema = z.object({
  name: z.string().min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.email("Email inválido"),
  password: z.string().min(6, "Senha deve ter pelo menos 6 caracteres"),
  enrollment: z.string().min(1, "Matrícula é obrigatória")
});

export async function createStudent(req, res) {
  try {
    const validatedData = createStudentSchema.parse(req.body);

    const { name, email, password, enrollment } = validatedData;

    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(409).json({
        error: "Já existe um usuário com este email"
      });
    }

    const existingEnrollment = await prisma.student.findUnique({
      where: { enrollment }
    });

    if (existingEnrollment) {
      return res.status(409).json({
        error: "Já existe um aluno com esta matrícula"
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: "ALUNO",
        student: {
          create: {
            enrollment
          }
        }
      },
      include: {
        student: true
      }
    });

    return res.status(201).json({
      message: "Aluno cadastrado com sucesso",
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        active: newUser.active
      },
      student: newUser.student
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: "Dados inválidos",
        details: error.issues
      });
    }

    console.error("Erro ao criar aluno:", error);
    return res.status(500).json({
      error: "Erro interno no servidor"
    });
  }
}

export async function listStudents(req, res) {
  try {
    const students = await prisma.student.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            active: true,
            createdAt: true
          }
        }
      },
      orderBy: {
        createdAt: "desc"
      }
    });

    return res.status(200).json(students);
  } catch (error) {
    console.error("Erro ao listar alunos:", error);
    return res.status(500).json({
      error: "Erro interno no servidor"
    });
  }
}