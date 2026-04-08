import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";

async function createAdmin() {
  const password = "123456"; // depois você muda
  const passwordHash = await bcrypt.hash(password, 10);

  const admin = await prisma.user.create({
    data: {
      name: "Peterson",
      email: "admin@ciclo.com",
      passwordHash,
      role: "GESTAO"
    }
  });

  console.log("Admin criado:", admin);
}

createAdmin()
  .catch(console.error)
  .finally(() => prisma.$disconnect());