// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR007 - Declarative React Router setup
// Define the complete route tree in Declarative Mode. Connect the main and
// protected layouts, page components, route parameters and nested outlets.

// FR028 - Show a Not Found page
// Add a fallback route for unknown app URLs. Missing event IDs must reach the
// same clear Not Found experience rather than leaving an empty or broken page.

// MINIMALES ROUTING (Lennart) – damit Registrierung, Login und Zugriffsschutz
// testbar sind. Die <Placeholder>-Routen werden durch die echten Seiten ersetzt,
// sobald diese einen Default-Export haben (z. B. element={<HomePage />}).

import { Route, Routes } from "react-router";
import MainLayout from "./layouts/MainLayout";
import ProtectedLayout from "./layouts/ProtectedLayout";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";

function Placeholder({ title }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-slate-600">Platzhalter </p>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Öffentlich */}
        <Route index element={<Placeholder title="Startseite (HomePage)" />} />
        <Route path="events/:id" element={<Placeholder title="Event-Details (EventDetailsPage)" />} />
        <Route path="signin" element={<SignInPage />} />
        <Route path="signup" element={<SignUpPage />} />

        {/* Geschützt (FR016) – nur für angemeldete Nutzer */}
        <Route element={<ProtectedLayout />}>
          <Route path="events/new" element={<Placeholder title="Event erstellen (CreateEventPage)" />} />
          <Route path="events/:id/edit" element={<Placeholder title="Event bearbeiten (EditEventPage)" />} />
        </Route>

        {/* FR028 */}
        <Route path="*" element={<Placeholder title="404 – Seite nicht gefunden (NotFoundPage)" />} />
      </Route>
    </Routes>
import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import HomePage from "./pages/HomePage.jsx"

export default function App() {
      return (
    <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
  <Route index element={<HomePage />}  />
  <Route path="events/:id" element={<h1>Event-Details</h1>} />
</Route>
<Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
