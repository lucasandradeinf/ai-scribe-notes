import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import api from "../services/api";
import type { Note } from "../types/notes";

export default function NoteDetailPage() {
  const { id } = useParams();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [showRaw, setShowRaw] = useState(false);

  useEffect(() => {
    async function fetchNote() {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (err) {
        console.error("Failed to load note:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchNote();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto p-8">
        <div className="animate-pulse h-6 bg-slate-200 w-1/3 rounded mb-6" />
        <div className="animate-pulse h-96 bg-slate-200 rounded" />
      </div>
    );
  }

  if (!note) {
    return (
      <div className="max-w-6xl mx-auto p-8 text-red-500">
        Note not found.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-slate-800">
          Clinical Note
        </h1>
        <p className="text-slate-500 mt-2">
          Created on {new Date(note.createdAt).toLocaleString()}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* AI Structured Summary */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-slate-800">
                AI Structured Summary
              </h2>

              <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
                Structured
              </span>
            </div>

            <div className="prose prose-slate max-w-none prose-headings:text-slate-800 prose-strong:text-slate-900 prose-li:marker:text-emerald-600">
             <ReactMarkdown>
                {note.processedText ?? ""}
             </ReactMarkdown>
            </div>
          </div>

          {/* Audio Player (if exists) */}
          {note.audioUrl && (
            <div className="bg-white p-6 rounded-2xl shadow-sm border">
              <h3 className="font-semibold text-slate-800 mb-4">
                Audio Recording
              </h3>

              <audio
                controls
                src={note.audioUrl}
                className="w-full"
              />
            </div>
          )}

          {/* Raw Transcription Toggle */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <button
              onClick={() => setShowRaw(!showRaw)}
              className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition"
            >
              {showRaw ? "Hide Raw Transcription" : "Show Raw Transcription"}
            </button>

            {showRaw && (
              <div className="mt-4 border-t pt-4 text-sm text-slate-600 whitespace-pre-wrap">
                {note.rawText}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Patient Info */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              Patient Information
            </h2>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-slate-500">Name</p>
                <p className="font-medium text-slate-800">
                  {note.patient?.name}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Date of Birth</p>
                <p className="font-medium text-slate-800">
                  {note.patient?.dob
                    ? new Date(note.patient.dob).toLocaleDateString()
                    : "-"}
                </p>
              </div>

              <div>
                <p className="text-slate-500">Patient ID</p>
                <p className="font-medium text-slate-800 break-all">
                  {note.patient?.id}
                </p>
              </div>
            </div>
          </div>

          {/* Note Metadata */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">
              Note Metadata
            </h2>

            <div className="space-y-2 text-sm text-slate-600">
              <p>
                <span className="text-slate-500">Note ID:</span>{" "}
                {note.id}
              </p>

              <p>
                <span className="text-slate-500">Created:</span>{" "}
                {new Date(note.createdAt).toLocaleString()}
              </p>

              {note.updatedAt && (
                <p>
                  <span className="text-slate-500">Updated:</span>{" "}
                  {new Date(note.updatedAt).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
