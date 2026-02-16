import { Link } from "react-router-dom";
import type { Note } from "../types/notes";

interface Props {
  note: Note;
}

export default function NoteCard({ note }: Props) {
  const preview =
    note.processedText?.slice(0, 180) ||
    note.rawText?.slice(0, 180) ||
    "";

  const hasAudio = Boolean(note.audioUrl);

  return (
    <Link
      to={`/notes/${note.id}`}
      className="group block bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md hover:-translate-y-[2px] transition-all duration-200"
    >
      {/* Header */}
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">
            {note.patient?.name}
          </p>

          <p className="text-sm text-slate-500 mt-1">
            {new Date(note.createdAt).toLocaleString()}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          {note.processedText && (
            <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium">
              AI Structured
            </span>
          )}

          {hasAudio && (
            <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
              Audio
            </span>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="mt-4 border-t pt-4" />

      {/* Preview */}
      <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
        {preview}
        {preview.length >= 180 && "..."}
      </p>

      {/* Footer */}
      <div className="mt-6 flex justify-between items-center text-xs text-slate-400">
        <span>ID: {note.id.slice(0, 8)}...</span>

        <span className="group-hover:text-emerald-600 transition-colors">
          View Details →
        </span>
      </div>
    </Link>
  );
}
