import { useState } from "react";
import type { Patient } from "../types/patients";

interface Props {
  patients: Patient[];
  onSubmit: (data: FormData) => Promise<void>;
  loading: boolean;
}

export default function NoteForm({
  patients,
  onSubmit,
  loading,
}: Props) {
  const [selectedPatient, setSelectedPatient] = useState("");
  const [text, setText] = useState("");
  const [audio, setAudio] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!selectedPatient) {
      setError("Please select a patient.");
      return;
    }

    if (!text && !audio) {
      setError("Provide text or upload audio.");
      return;
    }

    const formData = new FormData();
    formData.append("patientId", selectedPatient);

    if (text) formData.append("text", text);
    if (audio) formData.append("audio", audio);

    try {
      await onSubmit(formData);

      // Reset after success
      setText("");
      setAudio(null);
      setSelectedPatient("");
    } catch {
      setError("Something went wrong while generating the note.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-2xl shadow-sm border space-y-8"
    >
      <div>
        <h2 className="text-2xl font-semibold text-slate-800">
          Create Clinical Note
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Enter clinical text or upload an audio recording.
        </p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Patient Select */}
      <div>
        <label className="block mb-2 font-medium text-slate-700">
          Select Patient
        </label>

        <select
          value={selectedPatient}
          onChange={(e) => setSelectedPatient(e.target.value)}
          disabled={loading}
          className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none disabled:bg-slate-100"
        >
          <option value="">Select patient...</option>
          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {/* Text Input */}
      <div>
        <label className="block mb-2 font-medium text-slate-700">
          Clinical Text (optional)
        </label>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={6}
          disabled={loading}
          className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-emerald-500 focus:outline-none disabled:bg-slate-100"
          placeholder="Describe symptoms, history, or clinical observations..."
        />
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 text-slate-400 text-sm">
        <div className="flex-1 border-t" />
        OR
        <div className="flex-1 border-t" />
      </div>

      {/* Audio Upload*/}
     <div>
        <label className="block mb-3 font-medium text-slate-700">
            Upload Audio Recording
        </label>

        <label
            htmlFor="audio-upload"
            className={`flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-xl cursor-pointer transition
        ${
            audio
          ? "border-emerald-500 bg-emerald-50"
          : "border-slate-300 hover:border-emerald-400 hover:bg-slate-50"
        }
        `}
        >
        <input
            id="audio-upload"
            type="file"
            accept="audio/*"
            onChange={(e) =>
                setAudio(e.target.files ? e.target.files[0] : null)
        }
            className="hidden"
        />

        {!audio ? (
        <>
            <svg
            className="w-10 h-10 text-slate-400 mb-4"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            viewBox="0 0 24 24"
            >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 19V6l12-2v13"
            />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
            </svg>

            <p className="text-slate-600 font-medium">
            Click to upload audio file
            </p>

            <p className="text-sm text-slate-400 mt-1">
             Supported formats: MP3, WAV, M4A
            </p>
        </>
        ) : (
        <>
            <p className="text-emerald-700 font-semibold">
             ✔ {audio.name}
            </p>

            <p className="text-sm text-slate-500 mt-1">
            Click to replace file
            </p>
        </>
        )}
        </label>
     </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-xl text-white font-semibold transition flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-5 w-5 text-white"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
            Generating Clinical Note...
          </>
        ) : (
          "Generate Clinical Note"
        )}
      </button>
    </form>
  );
}
