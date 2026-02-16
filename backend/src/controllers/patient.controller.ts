import { Request, Response, NextFunction } from "express";
import { PatientService } from "../services/patient.service";
import { CreatePatientInput } from "../validators/patient.validator";

const patientService = new PatientService();

export class PatientController {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const page = Number(req.query.page) || 1;
      const limit = Number(req.query.limit) || 10;

      const result = await patientService.list(page, limit);
      res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const body = req.body as CreatePatientInput;

      const patient = await patientService.create({
        ...body,
        dob: new Date(body.dob), // conversão acontece aqui
      });

      res.status(201).json(patient);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      const patient = await patientService.findById(id);

      if (!patient) {
        return res.status(404).json({ error: "Patient not found" });
      }

      res.json(patient);
    } catch (error) {
      next(error);
    }
  }
}
