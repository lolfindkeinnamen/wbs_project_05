// Login-/Register-Buttons für die Navbar im MainLayout.
// Einbinden im Header:  <AuthNavButtons />
//
// Abgemeldet: "Anmelden" + "Registrieren"
// Angemeldet: "Abmelden" (FR029 – Anzeige des Nutzers selbst gehört zu FR024 im MainLayout)

import { NavLink, useNavigate } from "react-router";
import { signOut, useAuth } from "../lib/auth";

const baseLink = "rounded-lg px-3 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-indigo-300";

type AuthNavButtonsProps = {
  className?: string;
};

export default function AuthNavButtons({ className = "" }: AuthNavButtonsProps) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  function handleSignOut() {
    signOut();
    navigate("/signin", { replace: true });
  }

  if (isAuthenticated) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <button
          type="button"
          onClick={handleSignOut}
          className={`${baseLink} border border-slate-400 text-slate-100 hover:bg-white/10`}
        >
          Abmelden
        </button>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <NavLink
        to="/signin"
        className={({ isActive }) =>
          `${baseLink} ${isActive ? "bg-slate-100 text-slate-900" : "text-slate-700 hover:bg-slate-100"}`
        }
      >
        Anmelden
      </NavLink>
      <NavLink
        to="/signup"
        className={({ isActive }) =>
          `${baseLink} ${isActive ? "bg-indigo-500" : "bg-indigo-600 hover:bg-indigo-500"} text-white shadow-sm`
        }
      >
        Registrieren
      </NavLink>
    </div>
  );
}
