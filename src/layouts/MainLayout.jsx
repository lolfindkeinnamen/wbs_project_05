// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR024 - Share the signed-in user
// Display the signed-in user's name or an image placeholder in the shared
// header, and make that user available to nested pages through outlet context.

// FR029 - Sign out
// Let the user sign out from the shared header. Clear the local session and
// navigate away from any page that requires authentication.

// PLATZHALTER (Lennart) – minimaler Header, damit Login/Registrierung testbar sind.
// Frank: Header/Styling, Nutzeranzeige (FR024) und Logout (FR029)
//   - Anmeldestatus + Nutzer:  const { user, isAuthenticated } = useAuth();  (../lib/auth)
//   - Vollständiges Profil:    getProfile()  (../lib/auth)
//   - Logout:                  signOut()  – oder einfach <AuthNavButtons /> verwenden
//   - Weitergabe an Seiten:    <Outlet context={{ user }} />

import { Link, Outlet } from "react-router";
import AuthNavButtons from "../components/AuthNavButtons";
import { useAuth } from "../lib/auth";

export default function MainLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to="/" className="text-lg font-bold text-indigo-600">
            Event Scheduler
          </Link>
          {user?.email && (
  <span className="inline-flex items-center gap-2">
    <span
      aria-hidden="true"
      className="grid h-8 w-8 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700"
    >
      {user.email[0].toUpperCase()}
    </span>
    <span>Angemeldet als {user.email}</span>
  </span>
)}
          <AuthNavButtons />
        </nav>
      </header>

      <main>
        <Outlet context={{ user }} />
      </main>
    </div>
  );
}
