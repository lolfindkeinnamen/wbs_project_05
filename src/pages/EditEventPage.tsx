import type { EventT } from "../types/event";
import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { FormCard, FormField } from "../components/ui/Form.jsx"
import { getAuthHeaders, API_BASE_URL } from "../lib/auth.js";
import { useNavigate, useParams } from "react-router";
// This file is yours to type. The marker names the requirement so the brief,
// issue, agent and source file all use the same words.

// FR022 - Edit an event
// Load the route's event into a prefilled form, keep edits in React state, send
// an authenticated update, handle failures, and show the saved event.

export default function EditEventPage() {
    const [formData, setFormData] = useState({ title: "", description: "", date: "", location: "", latitude: "", longitude: "" })
    const [error, setError] = useState<string | null>(null)
    const navigate = useNavigate()
    const { id } = useParams()
    const [isSubmitting, setIsSubmitting] = useState(false)
    
    useEffect(() => {
        const loadEvent = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/events/${id}`)
                if (!response.ok) {
                setError(`Unable to load event (status ${response.status})`)
                return
            }
            const savedEvent: EventT = await response.json()
            // The API stores UTC ("...Z"); datetime-local needs local time without a zone.
            const eventDate = new Date(data.date)
            const localDate = new Date(eventDate.getTime() - eventDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
            setFormData({ title: data.title, description: data.description, date: localDate, location: data.location, latitude: data.latitude, longitude: data.longitude })

            } catch {
                setError("Server not reachable")
            }
          };
        loadEvent();
    }, [id]);

    function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
        const name = event.target.name
        const value = event.target.value

        setFormData({
  title: data.title,
  description: data.description ?? "",
  date: localDate,
  location: data.location,
  latitude: data.latitude?.toString() ?? "",
  longitude: data.longitude?.toString() ?? "",
})
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setIsSubmitting(true)
        try {
            const headers = new Headers({
  "Content-Type": "application/json",
})

const authHeaders = getAuthHeaders()

if (authHeaders.Authorization) {
  headers.set("Authorization", authHeaders.Authorization)
}
             const response = await fetch(`${API_BASE_URL}/events/${id}`, {
  method: "PUT",
  headers,
  body: JSON.stringify({
    ...formData,
    date: formData.date
      ? new Date(formData.date).toISOString()
      : formData.date,
  }),
})
            if (!response.ok) {
                setError(`Unable to save event (status ${response.status})`)
                return
            }
            const savedEvent = await response.json()
            navigate(`/events/${savedEvent.id}`)
        } catch {
            setError("Server not reachable")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (<FormCard title="Edit Event"><form onSubmit={handleSubmit}>
        <FormField label="Title" htmlFor="title"><input id="title" name="title" value={formData.title} onChange={handleChange} className="input w-full" /></FormField>
        <FormField label="Description" htmlFor="description"><textarea id="description" name="description" value={formData.description} onChange={handleChange} className="textarea w-full"></textarea></FormField>
        <FormField label="Date" htmlFor="date"><input id="date" name="date" value={formData.date} onChange={handleChange} type="datetime-local" className="input w-full"></input></FormField>
        <FormField label="Location" htmlFor="location"><input id="location" name="location" value={formData.location} onChange={handleChange} className="input w-full"></input></FormField>
        <FormField label="Latitude" htmlFor="latitude"><input id="latitude" name="latitude" value={formData.latitude} onChange={handleChange} type="number" step="any" className="input w-full"></input></FormField>
        <FormField label="Longitude" htmlFor="longitude"><input id="longitude" name="longitude" value={formData.longitude} onChange={handleChange} type="number" step="any" className="input w-full"></input></FormField>
        {error && <div className="alert alert-error">{error}</div>}
        <button type="submit" className="btn btn-primary w-full" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save"}</button>
        </form>
        </FormCard>)
}
