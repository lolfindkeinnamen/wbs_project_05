// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR013 - Event details page
// Read the event ID from the route, fetch that event when the ID changes, keep
// it in React state, and give the user useful loading and failure feedback.


import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import NotFoundPage from "./NotFoundPage.jsx"
import { getAuthHeaders, API_BASE_URL } from "../lib/auth.js";
import type { EventT } from '../types/event.ts'

// Darstellung wie in EventCardShell (de-DE), nur ausführlicher mit Jahr und Wochentag
const dayFormat = new Intl.DateTimeFormat("de-DE", { day: "2-digit" });
const monthFormat = new Intl.DateTimeFormat("de-DE", { month: "short" });
const longDateFormat = new Intl.DateTimeFormat("de-DE", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const timeFormat = new Intl.DateTimeFormat("de-DE", { hour: "2-digit", minute: "2-digit" });

type DateBadgeT2 = {
    date: Date
};

// Gleicher Datums-Badge wie in EventCardShell
function DateBadge({ date }: DateBadgeT2) {
    return (
        <div className="neon-border rounded-box flex w-16 shrink-0 flex-col items-center py-2 text-center">
            <span className="font-display neon-text text-2xl leading-none font-bold">{dayFormat.format(date)}</span>
            <span className="text-primary mt-1 text-xs font-semibold tracking-widest uppercase">
                {monthFormat.format(date).replace(".", "")}
            </span>
        </div>
    );
}

// Gleiches Ort-Icon wie in EventCardShell
function LocationIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            className="text-secondary size-4 shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
        >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
        </svg>
    );
}

function BackLink() {
    return (
        <Link to="/" className="btn btn-outline btn-primary">
            ← Zurück zur Übersicht
        </Link>
    );
}

const EventDetailsPage = () => {

    const { id } = useParams();
    const navigate = useNavigate()
    const [eventDetails, setEventDetails] = useState<EventT | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    useEffect(() => {

        const loadEventDetails = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/events/${id}`);
                if (!res.ok) throw new Error('Laden fehlgeschlagen');
                const data: EventT = await res.json();
                setEventDetails(data);
            }catch (err) {
                if (err instanceof Error)
                {setError(err.message)};
            } finally {
                setLoading(false);                 // fertig, egal ob gut oder schlecht
            }
        };
        setEventDetails (null)
        setLoading (true)
        setError (null)
        loadEventDetails();                        // direkt aufrufen

    }, [id]);

    async function handleDelete() {
        const confirmed = window.confirm("Are you sure?")
        if (!confirmed) {
            return
        }
        try {
            const response = await fetch(`${API_BASE_URL}/events/${id}`, {method: "DELETE", headers: {...getAuthHeaders()}})
            if (!response.ok) {
            setDeleteError(`Unable to delete event (status ${response.status})`)
            return
            }
            navigate("/")
            } catch {
            setDeleteError("Server not reachable")
            }
        }


    if (loading === true && error === null) {
        return (
            <div className="text-base-content/70 mx-auto flex max-w-3xl items-center justify-center gap-3 py-16">
                <span className="loading loading-spinner text-primary" aria-hidden="true"></span>
                <p>Lädt ...</p>
            </div>
        );
    }
else if (eventDetails === null && error === null)
    return (<NotFoundPage />);

    else if (loading === false && error === null && eventDetails !== null) {
        // nur für die Anzeige: ungültiges Datum wird einfach weggelassen
        const parsed = new Date(eventDetails.date);
        const hasDate = !Number.isNaN(parsed.getTime());

        return (<>
            <div className="mx-auto max-w-3xl">
                <article className="card glass">
                    <div className="card-body gap-6">
                        <div className="flex items-start gap-4">
                            {hasDate && <DateBadge date={parsed} />}
                            <div className="min-w-0">
                                <p className="text-primary text-xs font-semibold tracking-widest uppercase">Event Details</p>
                                <h1 className="card-title mt-1 text-2xl leading-snug break-words sm:text-3xl">
                                    {eventDetails.title}
                                </h1>
                                <p className="text-base-content/70 mt-2 flex flex-wrap items-center gap-x-2 text-sm">
                                    {hasDate && (
                                        <span>{longDateFormat.format(parsed)}, {timeFormat.format(parsed)} Uhr</span>
                                    )}
                                    {hasDate && eventDetails.location && <span aria-hidden="true">·</span>}
                                    {eventDetails.location && (
                                        <span className="inline-flex items-center gap-1">
                                            <LocationIcon />
                                            <span className="break-words">{eventDetails.location}</span>
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>

                        {eventDetails.description && (
                            <p className="text-base-content/80 leading-relaxed break-words whitespace-pre-line">
                                {eventDetails.description}
                            </p>
                        )}

                        <div className="card-actions">
                            <BackLink />
                        </div>
                    </div>
                </article>
            </div>
            <Link to={`/events/${id}/edit`} className="btn btn-outline btn-primary">
            Edit
        </Link>
            {deleteError && <div className="alert alert-error">{deleteError}</div>}
            <button onClick={handleDelete} onSubmit={handleDelete} className="btn btn-error">Delete</button>
        </>);
    }
    else if (error) {
        return (
            <div className="mx-auto flex max-w-3xl flex-col items-start gap-4">
                <div role="alert" className="alert alert-error w-full">Fetch der Daten nicht möglich</div>
                <BackLink />
            </div>
        );
    }

};

export default EventDetailsPage;

// FR023 - Keep event details current
// Cancel or ignore an older in-flight request when the route changes so its
// response cannot replace the event selected by the current URL.

// FR027 - Delete an event
// Ask for confirmation, send an authenticated delete request, handle failure,
// and return to an event list that no longer shows the deleted event.
