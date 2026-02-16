import { Request, Response, NextFunction } from "express";
import { NoteService } from "../services/note.service";
import { StorageService } from "../services/storage.service";

const noteService = new NoteService();

export class NoteController {
  async create(req: Request, res: Response, next: NextFunction) {
  try {
    const { patientId, text } = req.body;

    if (!req.body.text && !req.file) {
      return res.status(400).json({
        error: "Text or audio file must be provided",
      });
    }

    let rawText = text;
    let fileUrl: string | undefined;

    if (req.file) {
      const storageService = new StorageService();
      fileUrl = await storageService.uploadFile(
        req.file.path,
        req.file.mimetype
    );
      rawText = await noteService.transcribeAudio(req.file.path);
    }

    if (!rawText) {
      return res.status(400).json({ error: "Text or audio required" });
    }

    const processedText = await noteService.generateSummary(rawText);

    const note = await noteService.create({
      patientId,
      rawText,
      processedText,
      audioUrl: fileUrl,
    });

    res.status(201).json(note);
  } catch (error) {
    next(error);
  }
}

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const notes = await noteService.list();
      res.json(notes);
    } catch (error) {
      next(error);
    }
  }

  async findById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = req.params.id as string;

      const note = await noteService.findById(id);

      if (!note) {
        return res.status(404).json({ error: "Note not found" });
      }

      res.json(note);
    } catch (error) {
      next(error);
    }
  }
}
