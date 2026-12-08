// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR013 - Event details page
// Read the event ID from the route, fetch that event when the ID changes, keep
// it in React state, and give the user useful loading and failure feedback.


import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import NotFoundPage from "./NotFoundPage.jsx"
import { getAuthHeaders, API_BASE_URL } from "../lib/auth.js";

const EventDetailsPage = () => {

    const { id } = useParams();
    const navigate = useNavigate()
    const [eventDetails, setEventDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleteError, setDeleteError] = useState(null);

    useEffect(() => {

        const loadEventDetails = async () => {
            try {
                const res = await fetch(`http://localhost:3001/api/events/${id}`);
                if (!res.ok) throw new Error('Laden fehlgeschlagen');
                const data = await res.json();
                setEventDetails(data);
            } catch (err) {
                setError(err.message);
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
        return (<p>Lädt ...</p>);
    }
else if (eventDetails === null && error === null)
    return (<NotFoundPage />);

    else if (loading === false && error === null) {
        return (<><h1>Event Details</h1>
            <p>
                {eventDetails.title}
            </p>
            <p>
                {eventDetails.description}
            </p>
            <p>
                {eventDetails.date}
            </p>
            <p>
                {eventDetails.location}
            </p>
            {deleteError && <div className="alert alert-error">{deleteError}</div>}
            <button onClick={handleDelete} onSubmit={handleDelete} className="btn btn-error">Delete</button>
        </>);
    }
    else if (error) {
        return (<p>Fetch der Daten nicht möglich</p>);
    }

};

export default EventDetailsPage;

// FR023 - Keep event details current
// Cancel or ignore an older in-flight request when the route changes so its
// response cannot replace the event selected by the current URL.

// FR027 - Delete an event
// Ask for confirmation, send an authenticated delete request, handle failure,
// and return to an event list that no longer shows the deleted event.
