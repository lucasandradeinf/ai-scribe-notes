import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import api from "../services/api";
import type { Note } from "../types/notes";

export default function NotesListPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    try {
      const res = await api.get<Note[]>("/notes");

      const sorted = res.data.sort((a, b) =>
        sortOrder === "desc"
          ? new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
          : new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
      );

      setNotes(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (notes.length > 0) {
      const sorted = [...notes].sort((a, b) =>
        sortOrder === "desc"
          ? new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
          : new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
      );

      setNotes(sorted);
    }
  }, [sortOrder]);

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="animate-pulse h-8 bg-slate-200 w-1/4 rounded" />
        <div className="animate-pulse h-32 bg-slate-200 rounded" />
        <div className="animate-pulse h-32 bg-slate-200 rounded" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">
            Clinical Notes
          </h2>
          <p className="text-slate-500 mt-2">
            {notes.length} notes recorded
          </p>
        </div>

        <select
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(e.target.value as "desc" | "asc")
          }
          className="border rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-500"
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {notes.length === 0 && (
        <div className="text-slate-500 bg-white p-8 rounded-xl border shadow-sm">
          No notes created yet.
        </div>
      )}

      {/* Notes */}
      {notes.map((note) => (
        <div
          key={note.id}
          className="bg-white p-8 rounded-2xl shadow-sm border hover:shadow-md transition"
        >
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold text-lg text-emerald-700">
                {note.patient?.name}
              </p>

              <p className="text-sm text-slate-500 mt-1">
                {new Date(note.createdAt).toLocaleString()}
              </p>
            </div>

            <div className="flex gap-2">
              <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
                AI Structured
              </span>

              {note.audioUrl && (
                <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                  Audio
                </span>
              )}
            </div>
          </div>

          <div className="border-t my-4" />

          <div className="prose prose-sm prose-slate max-w-none line-clamp-3">
            <ReactMarkdown>
              {note.processedText ?? ""}
            </ReactMarkdown>
          </div>

          <div className="flex justify-between items-center mt-6 text-sm">
            <p className="text-slate-400">
              ID: {note.id.slice(0, 8)}...
            </p>

            <Link
              to={`/notes/${note.id}`}
              className="text-emerald-600 hover:text-emerald-700 font-medium"
            >
              View Details →
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
