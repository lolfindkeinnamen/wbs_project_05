// FR014 - Sign-up page
// Collect registration details with React state or a form action, send them to
// the API, show success or failure, and navigate to Sign-In after success.

import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import Alert from "../components/Alert";
import FormField from "../components/FormField";
import { signUp, useAuth } from "../lib/auth";

const MIN_PASSWORD_LENGTH = 8;
const REDIRECT_DELAY_MS = 1200;

export default function SignUpPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [form, setForm] = useState({ email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [registeredEmail, setRegisteredEmail] = useState<string | null>(null);

  // Nach erfolgreicher Registrierung kurz die Erfolgsmeldung zeigen und dann
  // zur Anmeldung wechseln. Die E-Mail wird dort vorausgefüllt.
  useEffect(() => {
    if (!registeredEmail) return;
    const timeoutId = setTimeout(() => {
      navigate("/signin", { replace: true, state: { registered: true, email: registeredEmail } });
    }, REDIRECT_DELAY_MS);
    return () => clearTimeout(timeoutId);
  }, [registeredEmail, navigate]);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const email = form.email.trim();
    if (form.password.length < MIN_PASSWORD_LENGTH) {
      setError(`Das Passwort muss mindestens ${MIN_PASSWORD_LENGTH} Zeichen lang sein.`);
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Die Passwörter stimmen nicht überein.");
      return;
    }

    setIsSubmitting(true);
    try {
      await signUp({ email, password: form.password });
      setRegisteredEmail(email);
    } catch (err) {
      setError((err as Error).message);
      setIsSubmitting(false);
    }
  }

  const isDone = registeredEmail !== null;

  return (
    <section className="mx-auto w-full max-w-md px-4 py-10 sm:py-16">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">Registrieren</h1>
        <p className="mt-1 text-sm text-slate-600">Erstelle ein Konto, um eigene Events anzulegen.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          <FormField
            id="email"
            label="E-Mail"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          <FormField
            id="password"
            label="Passwort"
            type="password"
            autoComplete="new-password"
            required
            minLength={MIN_PASSWORD_LENGTH}
            hint={`Mindestens ${MIN_PASSWORD_LENGTH} Zeichen.`}
            value={form.password}
            onChange={handleChange}
            disabled={isSubmitting}
          />
          <FormField
            id="confirmPassword"
            label="Passwort wiederholen"
            type="password"
            autoComplete="new-password"
            required
            value={form.confirmPassword}
            onChange={handleChange}
            disabled={isSubmitting}
          />

          <Alert variant="error">{error}</Alert>
          <Alert variant="success">
            {isDone && "Registrierung erfolgreich! Du wirst zur Anmeldung weitergeleitet …"}
          </Alert>

          <button
            type="submit"
            disabled={isSubmitting || !form.email || !form.password || !form.confirmPassword}
            className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDone ? "Erfolgreich registriert" : isSubmitting ? "Wird registriert …" : "Konto erstellen"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          Schon registriert?{" "}
          <Link to="/signin" className="font-medium text-indigo-600 hover:underline">
            Zur Anmeldung
          </Link>
        </p>
      </div>
    </section>
  );
}
