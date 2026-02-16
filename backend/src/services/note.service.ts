import { prisma } from "../lib/prisma";
import { openai } from "../lib/openai";
import { CreateNoteDTO } from "../dtos/create-note.dto";
import fs from "fs";

export class NoteService {
  
  async create(data: {
    patientId: string;
    rawText: string;
    processedText: string;
    audioUrl?: string;
  }) {
  return prisma.note.create({
    data,
    });
  }

  async generateSummary(text: string): Promise<string> {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a medical assistant. Summarize the following clinical note in a clear, structured way.",
        },
        {
          role: "user",
          content: text,
        },
      ],
    });

    return response.choices[0].message.content || "";
  }

  async transcribeAudio(filePath: string): Promise<string> {
    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(filePath),
      model: "whisper-1",
    });

    return transcription.text;
  }

  async list() {
    return prisma.note.findMany({
      include: {
        patient: true,
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async findById(id: string) {
    return prisma.note.findUnique({
      where: { id },
      include: { patient: true },
    });
  }
}
