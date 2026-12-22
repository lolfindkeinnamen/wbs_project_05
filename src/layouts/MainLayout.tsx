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
import AuthNavButtons from "../components/AuthNavButtons.jsx";
import AppHeader from "../components/ui/AppHeader";
import { useAuth } from "../lib/auth.js";

export default function MainLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
     <AppHeader
  nav={
    <li>
      <Link to="/">Startseite</Link>
    </li>
  }
  actions={
    <>
      {user?.email && (
        <span className="inline-flex items-center gap-2">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700"
          >
            {user.email[0].toUpperCase()}
          </span>
          <span className="sr-only lg:not-sr-only">Angemeldet als {user.email}</span>
        </span>
      )}
      <AuthNavButtons />
    </>
  }
/>

      <main>
        <Outlet context={{ user }} />
      </main>
    </div>
  );
}
