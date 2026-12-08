// This file is yours to type. App.jsx carries the FR028 marker because the fallback
import { Link } from "react-router";
export default function NotFoundPage() {
    return (
    <section>
      <h1>404 – Seite nicht gefunden</h1>
      <Link to="/">Zurück zur Startseite</Link>
    </section>
  );
}