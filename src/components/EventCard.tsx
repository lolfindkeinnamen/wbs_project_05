// This file is yours to type. The marker names the requirement so the brief,
// issue, agent and source file all use the same words.

// FR012 - Event card navigation
// Make the card take users to the matching /events/:id page through React
// Router. The card's content and styling are your group's design decision.


import { Link } from 'react-router';
import EventCardShell from './ui/EventCardShell.js'

import type {EventT} from '../types/event.ts'

type EventCardT = {

    event: EventT
};

const EventCard = ({event}: EventCardT) => {

    return (
        <Link to={`/events/${event.id}`}>
            <EventCardShell
            key={event.id}
            title={event.title}
            description={event.description}
            date={event.date}
            location={event.location}/>
        </Link>
    );
};

export default EventCard;