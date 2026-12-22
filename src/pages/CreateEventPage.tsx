import { useState, type ChangeEvent, type FormEvent } from "react";
import { FormCard, FormField } from "../components/ui/Form.jsx"
import { getAuthHeaders, API_BASE_URL } from "../lib/auth.js";
import { useNavigate } from "react-router";
// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR017 - Create event page
// Collect event data with React state or a form action, attach the stored token,
// create the event through the API, and show success or failure.

export default function CreateEventPage() {
    const [formData, setFormData] = useState({ title: "", description: "", date: "", location: "", latitude: "", longitude: "" })
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()
    const [isSubmitting, setIsSubmitting] = useState(false)


    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const name = event.target.name
        const value = event.target.value

        setFormData({ ...formData, [name]: value })
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsSubmitting(true)
        try {
                const response = await fetch(`${API_BASE_URL}/events`, {method: "POST", headers:{"Content-Type": "application/json", ...getAuthHeaders()}, body: JSON.stringify({ ...formData, date: formData.date ? new Date(formData.date).toISOString() : formData.date })})
            if (!response.ok) {
                setError(`Unable to create event (status ${response.status})`)

                return
            }
            const createdEvent = await response.json()
            navigate(`/events/${createdEvent.id}`)
        } catch {
            setError("Server not reachable")

        } finally {
            setIsSubmitting(false)
        }

    }

    return (<FormCard title="Create Event"><form onSubmit={handleSubmit}>
        <FormField label="Title" htmlFor="title"><input id="title" name="title" value={formData.title} onChange={handleChange} className="input w-full" /></FormField>
        <FormField label="Description" htmlFor="description"><textarea id="description" name="description" value={formData.description} onChange={handleChange} className="textarea w-full"></textarea></FormField>
        <FormField label="Date" htmlFor="date"><input id="date" name="date" value={formData.date} onChange={handleChange} type="datetime-local" className="input w-full"></input></FormField>
        <FormField label="Location" htmlFor="location"><input id="location" name="location" value={formData.location} onChange={handleChange} className="input w-full"></input></FormField>
        <FormField label="Latitude" htmlFor="latitude"><input id="latitude" name="latitude" value={formData.latitude} onChange={handleChange} type="number" step="any" className="input w-full"></input></FormField>
        <FormField label="Longitude" htmlFor="longitude"><input id="longitude" name="longitude" value={formData.longitude} onChange={handleChange} type="number" step="any" className="input w-full"></input></FormField>
        {error && <div className="alert alert-error">{error}</div>}
        <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? "Creating..." : "Submit"}</button>
        </form>
        </FormCard>)
}

// FR026 - Prevent duplicate event creation
// While creation is pending, show that work is in progress and disable the send
// button until the request finishes.
