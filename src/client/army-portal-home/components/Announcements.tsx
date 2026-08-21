import React from 'react'

import './Announcements.css'

import type { Announcement } from '../types'

interface AnnouncementsProps {
    announcements: Announcement[]
}

function formatDisplayDate(isoDate: string): string {
    const parsed: Date = new Date(isoDate)
    if (Number.isNaN(parsed.getTime())) {
        return isoDate
    }
    return parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function Announcements({ announcements }: AnnouncementsProps): React.JSX.Element {
    return (
        <section id="announcements" className="portal-announcements" aria-labelledby="announcements-heading">
            <h2 id="announcements-heading" className="portal-section-heading">Announcements</h2>
            <ul className="portal-announcements__list">
                {announcements.map((announcement: Announcement): React.JSX.Element => (
                    <li key={announcement.id} className="portal-announcements__item">
                        <div className="portal-announcements__meta">
                            <span className="portal-announcements__date">{formatDisplayDate(announcement.publishedAt)}</span>
                            {announcement.category !== undefined && (
                                <span className="portal-tag">{announcement.category}</span>
                            )}
                        </div>
                        <h3 className="portal-announcements__title">{announcement.title}</h3>
                        <p className="portal-announcements__body">{announcement.body}</p>
                        {announcement.author !== undefined && (
                            <div className="portal-announcements__author">{announcement.author}</div>
                        )}
                    </li>
                ))}
            </ul>
        </section>
    )
}
