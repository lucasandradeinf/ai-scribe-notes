import { prisma } from "../lib/prisma";
import { CreatePatientDTO } from "../dtos/create-patient.dto";

export class PatientService {
  async list(page: number, limit: number) {
    return prisma.patient.findMany({
      skip: (page - 1) * limit,
      take: limit,
      include: { notes: true },
    });
  }

  async create(data: CreatePatientDTO) {
    return prisma.patient.create({
      data,
    });
  }

  async findById(id: string) {
    return prisma.patient.findUnique({
      where: { id },
      include: { notes: true },
    });
  }
}
