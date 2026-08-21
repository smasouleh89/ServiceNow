export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low' | 'info'

export interface NavItem {
    id: string
    label: string
    href: string
    icon: string
    isActive?: boolean
}

export interface QuickAccessItem {
    id: string
    label: string
    href: string
    icon: string
    description?: string
}

export interface Announcement {
    id: string
    title: string
    body: string
    publishedAt: string // ISO 8601 date string
    author?: string
    category?: string
}

export interface AlertItem {
    id: string
    title: string
    message: string
    severity: AlertSeverity
    issuedAt: string // ISO 8601 date string
    expiresAt?: string
}

export interface UpcomingEvent {
    id: string
    title: string
    startDate: string // ISO 8601 date string
    endDate?: string
    location: string
    description?: string
}

export interface FeaturedResource {
    id: string
    title: string
    description: string
    href: string
    icon: string
    tag?: string
}
