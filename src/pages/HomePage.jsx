// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR011 - Home page event list
// Load events from the API when the page starts, keep the result in React state,
// handle failures, and display chronological event cards.

import { useState, useEffect } from "react";
import EventCardShell from "../components/ui/EventCardShell.jsx"

const HomePage = () => {


    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const loadEvent = async () => {
            try {
                const res = await fetch('http://localhost:3001/api/events?page=1&limit=10');
                if (!res.ok) throw new Error('Laden fehlgeschlagen');
                const data = await res.json();
                setEvents(data.results);          // Liste in den State
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);                 // fertig, egal ob gut oder schlecht
            }
        };

        loadEvent();                         // direkt aufrufen

    }, []);
    const sortedEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));
    if (loading === true && error === null) {
        return (<p>Lädt ...</p>);
    }
    else if (loading === false && error === null) {
        return (<><h1>Events</h1> <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>{sortedEvents.map((event) => (
            <EventCardShell key={event.id} title={event.title} description={event.description} date={event.date} location={event.location} />
        ))
        }</div> </>);
    }
    else if (error) {
        return (<p>Fetch der Daten nicht möglich</p>);
    }



};



export default HomePage;

// FR025 - Paginate the event list
// Use the API's pagination data to load previous and next pages. Keep the
// controls, loading state and visible event list in sync with each request.
