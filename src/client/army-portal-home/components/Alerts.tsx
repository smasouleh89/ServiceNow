import React from 'react'

import './Alerts.css'

import type { AlertItem, AlertSeverity } from '../types'

interface AlertsProps {
    alerts: AlertItem[]
}

function getSeverityClassName(severity: AlertSeverity): string {
    return `portal-alert-badge portal-alert-badge--${severity}`
}

function getSeverityLabel(severity: AlertSeverity): string {
    return severity.charAt(0).toUpperCase() + severity.slice(1)
}

function formatTimestamp(isoDate: string): string {
    const parsed: Date = new Date(isoDate)
    if (Number.isNaN(parsed.getTime())) {
        return isoDate
    }
    return parsed.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

export default function Alerts({ alerts }: AlertsProps): React.JSX.Element {
    return (
        <section id="alerts" className="portal-alerts" aria-labelledby="alerts-heading">
            <h2 id="alerts-heading" className="portal-section-heading">Alerts</h2>
            <ul className="portal-alerts__list">
                {alerts.map((alert: AlertItem): React.JSX.Element => (
                    <li key={alert.id} className="portal-alerts__item">
                        <span className={getSeverityClassName(alert.severity)}>{getSeverityLabel(alert.severity)}</span>
                        <div className="portal-alerts__content">
                            <h3 className="portal-alerts__title">{alert.title}</h3>
                            <p className="portal-alerts__message">{alert.message}</p>
                            <div className="portal-alerts__timestamps">
                                <span>Issued {formatTimestamp(alert.issuedAt)}</span>
                                {alert.expiresAt !== undefined && (
                                    <span> · Expires {formatTimestamp(alert.expiresAt)}</span>
                                )}
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}
