// FR015 - Sign-in page
// Collect credentials with React state or a form action, handle the login
// response, store its token, show failures, and navigate home after success.

import { useEffect, useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import Alert from "../components/Alert";
import FormField from "../components/FormField";
import { signIn, useAuth } from "../lib/auth";

const REDIRECT_DELAY_MS = 800;

export default function SignInPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  // ProtectedLayout schickt die ursprünglich gewünschte Seite in state.from mit,
  // damit man nach dem Login dort landet. Sonst geht es zur Startseite.
  const from = location.state?.from;
  const redirectTo = from ? `${from.pathname}${from.search ?? ""}${from.hash ?? ""}` : "/";
  const justRegistered = Boolean(location.state?.registered);

  const [email, setEmail] = useState<string>(location.state?.email ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signedInUser, setSignedInUser] = useState<{ email: string } | null>(null);

  // Nach erfolgreichem Login kurz die Erfolgsmeldung zeigen, dann weiterleiten.
  useEffect(() => {
    if (!signedInUser) return;
    const timeoutId = setTimeout(() => navigate(redirectTo, { replace: true }), REDIRECT_DELAY_MS);
    return () => clearTimeout(timeoutId);
  }, [signedInUser, navigate, redirectTo]);

  // Wer schon angemeldet ist, braucht die Seite nicht. Während des Logins
  // (isSubmitting) übernimmt der Effekt oben die Weiterleitung.
  if (isAuthenticated && !isSubmitting) {
    return <Navigate to={redirectTo} replace />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const user = await signIn({ email: email.trim(), password });
      setSignedInUser(user ?? { email: email.trim() });
    } catch (err) {
      setError((err as Error).message);
      setIsSubmitting(false);
    }
  }

  const isDone = signedInUser !== null;

  return (
    <section className="mx-auto w-full max-w-md px-4 py-10 sm:py-16">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Anmelden</h1>
        <p className="mt-1 text-sm text-slate-600">Melde dich an, um Events zu erstellen und zu verwalten.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {justRegistered && !isDone && !error && (
            <Alert variant="success">Registrierung erfolgreich. Du kannst dich jetzt anmelden.</Alert>
          )}
          {from && !justRegistered && !isDone && !error && (
            <Alert variant="info">Bitte melde dich an, um diese Seite zu sehen.</Alert>
          )}

          <FormField
            id="email"
            label="E-Mail"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={isSubmitting}
          />
          <FormField
            id="password"
            label="Passwort"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={isSubmitting}
          />

          <Alert variant="error">{error}</Alert>
          <Alert variant="success">{isDone && "Anmeldung erfolgreich! Du wirst weitergeleitet …"}</Alert>

          <button
            type="submit"
            disabled={isSubmitting || !email || !password}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDone ? "Angemeldet" : isSubmitting ? "Wird angemeldet …" : "Anmelden"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Noch kein Konto?{" "}
          <Link to="/signup" className="font-medium text-indigo-600 hover:underline">
            Jetzt registrieren
          </Link>
        </p>
      </div>
    </section>
  );
}
