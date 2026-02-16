import { Router } from "express";
import { NoteController } from "../controllers/note.controller";
import { validate } from "../middlewares/validate.middleware";
import { createNoteSchema } from "../validators/note.validator";
import { upload } from "../middlewares/upload.middleware";

const router = Router();
const controller = new NoteController();

router.post(
  "/",
  upload.single("audio"),
  validate(createNoteSchema),
  controller.create.bind(controller)
);
//router.post("/", validate(createNoteSchema), controller.create.bind(controller));
router.get("/", controller.list.bind(controller));
router.get("/:id", controller.findById.bind(controller));
//router.post("/", upload.single("audio"), controller.create.bind(controller));

export default router;
