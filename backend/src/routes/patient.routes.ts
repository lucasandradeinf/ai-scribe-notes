import { Router } from "express";
import { PatientController } from "../controllers/patient.controller";
import { validate } from "../middlewares/validate.middleware";
import { createPatientSchema } from "../validators/patient.validator";

const router = Router();
const controller = new PatientController();

router.get("/", controller.list.bind(controller));
router.get("/:id", controller.findById.bind(controller));
router.post(
  "/",
  validate(createPatientSchema),
  controller.create.bind(controller)
);

export default router;
