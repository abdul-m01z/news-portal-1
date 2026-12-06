import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { HttpError } from "@/lib/api";

export async function createUser(data: { name: string; email: string; password: string }) {
  if (await prisma.user.findUnique({ where: { email: data.email }, select: { id: true } })) {
    throw new HttpError(409, "An account with this email already exists");
  }
  const password = await bcrypt.hash(data.password, 10);
  // select: never return the password hash
  return prisma.user.create({
    data: { name: data.name, email: data.email, password, role: "USER" },
    select: { id: true, name: true, email: true, role: true }
  });
}
