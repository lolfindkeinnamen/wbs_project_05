import { useState } from "react";
import { FormCard, FormField } from "../components/ui/Form.jsx"
// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR017 - Create event page
// Collect event data with React state or a form action, attach the stored token,
// create the event through the API, and show success or failure.

export default function CreateEventPage() {
    const [formData, setFormData] = useState({title: "", description: "", date: "", location: "", latitude: "", longitude: ""})
    
    function handleChange(event) {
        const name = event.target.name
        const value = event.target.value

        setFormData({...formData, [name]: value})
    }
    
    return(<FormCard title="Create Event"><form> <FormField label="title" htmlFor="title"><input id="title" name="title" value={formData.title} onChange={handleChange} className="input w-full" /></FormField></form></FormCard>)
}

// FR026 - Prevent duplicate event creation
// While creation is pending, show that work is in progress and disable the send
// button until the request finishes.
