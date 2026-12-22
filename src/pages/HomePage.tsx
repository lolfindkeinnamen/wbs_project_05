// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR011 - Home page event list
// Load events from the API when the page starts, keep the result in React state,
// handle failures, and display chronological event cards.

// FR025 - Paginate the event list
// Use the API's pagination data to load previous and next pages. Keep the
// controls, loading state and visible event list in sync with each request.

import { useState, useEffect } from "react";
import EventCard from "../components/EventCard.js"
import { API_BASE_URL } from "../lib/auth.js";
import type { EventT, EventsResponseT } from '../types/event.ts'


type PaginationT = {

    currentPage: number,
    totalPages: number,
    hasNextPage: boolean,
    hasPreviousPage: boolean,

};

const HomePage = () => {

    const [events, setEvents] = useState<EventT[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    // Seiten-Infos aus der letzten erfolgreichen Antwort (null, bis die erste da ist)
    const [pagination, setPagination] = useState<PaginationT | null> (null);

    useEffect(() => {

        const loadEvents = async () => {
            try {
                const res = await fetch(`${API_BASE_URL}/events?page=${page}&limit=10`);
                if (!res.ok) throw new Error('Laden fehlgeschlagen');
                const data: EventsResponseT = await res.json();
                setEvents(data.results);          // Liste in den State
                setPagination({
                    currentPage: data.currentPage,
                    totalPages: data.totalPages,
                    hasNextPage: data.hasNextPage,
                    hasPreviousPage: data.hasPreviousPage,
                });
            } catch (err) {
              if (err instanceof Error)
                {setError(err.message)};
            } finally {
                setLoading(false);                 // fertig, egal ob gut oder schlecht
            }
        };

        setLoading(true);                          // neue Seite: wieder laden, alten Fehler weg
        setError(null);
        loadEvents();

    }, [page]);

    const sortedEvents = [...events].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    // Nur der Listenbereich wechselt zwischen Lädt / Fehler / Liste
    let content;
    if (loading === true && error === null) {
        content = <p>Lädt ...</p>;
    }
    else if (loading === false && error === null) {
        content = (<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>{sortedEvents.map((event) => (
            <EventCard key={event.id} event={event} />
        ))
        }</div>);
    }
    else if (error) {
        content = <p>Fetch der Daten nicht möglich</p>;
    }

    return (<>
        <h1>Events</h1>
        {content}
        {/* Knöpfe bleiben sichtbar, sind aber gesperrt, solange geladen wird */}
        <nav className="mt-8 flex items-center justify-center gap-4" aria-label="Seiten">
            <button
                type="button"
                className="btn btn-primary"
                onClick={() => setPage((p) => p - 1)}
                disabled={loading || !pagination?.hasPreviousPage}
            >
                Zurück
            </button>
            <span>Seite {page} von {pagination?.totalPages ?? "…"}</span>
            <button
                type="button"
                className="btn btn-primary"
                onClick={() => setPage((p) => p + 1)}
                disabled={loading || !pagination?.hasNextPage}
            >
                Weiter
            </button>
        </nav>
    </>);

};

export default HomePage;
