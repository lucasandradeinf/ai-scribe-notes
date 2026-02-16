import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../services/api";
import type { Patient } from "../types/patients";
import type { Note } from "../types/notes";
import NoteForm from "../components/NoteForm";

export default function CreateNotePage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [generatedNote, setGeneratedNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchPatients();
  }, []);

  async function fetchPatients() {
    try {
      const res = await api.get("/patients");
      setPatients(res.data);
    } catch (err) {
      console.error("Error loading patients:", err);
      toast.error("Failed to load patients.");
    }
  }

  async function handleSubmit(formData: FormData) {
    const toastId = toast.loading("Generating clinical note...");

    try {
      setLoading(true);
      setGeneratedNote(null);

      const res = await api.post("/notes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setGeneratedNote(res.data);

      toast.success("Clinical note generated successfully!", {
        id: toastId,
      });

      // Scroll to result smoothly
      setTimeout(() => {
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }, 200);

      // Optional auto redirect after 2.5s
      setTimeout(() => {
        navigate(`/notes/${res.data.id}`);
      }, 2500);

    } catch (err) {
      console.error(err);
      toast.error("Failed to generate clinical note.", {
        id: toastId,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-10 max-w-4xl mx-auto">
      <NoteForm
        patients={patients}
        onSubmit={handleSubmit}
        loading={loading}
      />

      {generatedNote && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-slate-800">
              Generated Summary
            </h2>

            <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
              AI Structured
            </span>
          </div>

          <div className="text-sm text-slate-700 whitespace-pre-wrap leading-relaxed">
            {generatedNote.processedText}
          </div>

          <div className="mt-6 text-right">
            <button
              onClick={() => navigate(`/notes/${generatedNote.id}`)}
              className="text-emerald-600 font-medium hover:underline"
            >
              View Full Note →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
