import express from "express";
import cors from "cors";
import patientRoutes from "./routes/patient.routes";
import noteRoutes from "./routes/note.routes";

export const app = express();

app.use(cors());
app.use(express.json());

app.use("/notes", noteRoutes);

app.use("/patients", patientRoutes);

app.get("/health", (_, res) => {
  res.json({ status: "ok" });
});
