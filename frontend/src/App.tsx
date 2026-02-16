import { Routes, Route, Navigate, NavLink } from "react-router-dom";
import NotesListPage from "./pages/NotesListPage";
import CreateNotePage from "./pages/CreateNotePage";
import NoteDetailPage from "./pages/NoteDetailPage";
import limeailogo from "./assets/limeailogo.png";

function App() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">

      {/* Header */}
      <header className="bg-white border-b shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-8 py-4 flex justify-between items-center">

          {/* Branding */}
          <div className="flex items-center gap-3">
              <div className="flex items-center gap-4">
                <img
                  src={limeailogo}
                  alt="Lime AI Logo"
                  className="h-10 w-10 object-contain"
                />
              </div>
            <div>
              <h1 className="text-lg font-semibold text-slate-800">
                Lime AI Scribe
              </h1>
              <p className="text-xs text-slate-400">
                Clinical Documentation Suite
              </p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-6 text-sm font-medium">

            <NavLink
              to="/notes"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? "text-emerald-600"
                    : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              Notes
            </NavLink>

            <NavLink
              to="/create"
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg transition ${
                  isActive
                    ? "bg-emerald-600 text-white"
                    : "bg-emerald-500 text-white hover:bg-emerald-600"
                }`
              }
            >
              New Note
            </NavLink>

          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<Navigate to="/notes" />} />
            <Route path="/notes" element={<NotesListPage />} />
            <Route path="/create" element={<CreateNotePage />} />
            <Route path="/notes/:id" element={<NoteDetailPage />} />
          </Routes>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Lime AI Clinical Notes Platform
      </footer>

    </div>
  );
}

export default App;
