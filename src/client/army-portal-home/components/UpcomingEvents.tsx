import React from 'react'

import './UpcomingEvents.css'

import type { UpcomingEvent } from '../types'

interface UpcomingEventsProps {
    events: UpcomingEvent[]
}

interface DateParts {
    day: string
    month: string
}

function getDateParts(isoDate: string): DateParts {
    const parsed: Date = new Date(isoDate)
    if (Number.isNaN(parsed.getTime())) {
        return { day: '--', month: '---' }
    }
    return {
        day: parsed.toLocaleDateString('en-US', { day: '2-digit' }),
        month: parsed.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    }
}

function sortByStartDate(events: UpcomingEvent[]): UpcomingEvent[] {
    return [...events].sort((a: UpcomingEvent, b: UpcomingEvent): number => a.startDate.localeCompare(b.startDate))
}

export default function UpcomingEvents({ events }: UpcomingEventsProps): React.JSX.Element {
    const sortedEvents: UpcomingEvent[] = sortByStartDate(events)

    return (
        <section id="events" className="portal-events" aria-labelledby="events-heading">
            <h2 id="events-heading" className="portal-section-heading">Upcoming Events</h2>
            <ul className="portal-events__list">
                {sortedEvents.map((event: UpcomingEvent): React.JSX.Element => {
                    const dateParts: DateParts = getDateParts(event.startDate)
                    return (
                        <li key={event.id} className="portal-events__item">
                            <div className="portal-events__date-block">
                                <span className="portal-events__date-day">{dateParts.day}</span>
                                <span className="portal-events__date-month">{dateParts.month}</span>
                            </div>
                            <div className="portal-events__content">
                                <h3 className="portal-events__title">{event.title}</h3>
                                <div className="portal-events__location">{event.location}</div>
                                {event.description !== undefined && (
                                    <p className="portal-events__description">{event.description}</p>
                                )}
                            </div>
                        </li>
                    )
                })}
            </ul>
        </section>
    )
}
