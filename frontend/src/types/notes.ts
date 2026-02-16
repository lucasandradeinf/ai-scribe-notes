import type { Patient } from "./patients";

export interface Note {
  id: string;

  patientId: string;
  patient?: Patient;

  rawText: string;
  processedText: string;

  createdAt: string;
  updatedAt?: string;
  
  audioUrl?: string | null;
}
