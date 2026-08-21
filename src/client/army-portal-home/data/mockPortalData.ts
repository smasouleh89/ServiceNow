import type {
    NavItem,
    QuickAccessItem,
    Announcement,
    AlertItem,
    UpcomingEvent,
    FeaturedResource,
} from '../types'

export const NAV_ITEMS: NavItem[] = [
    { id: 'home', label: 'Home', href: '#home', icon: '⌂', isActive: true },
    { id: 'quick-access', label: 'Quick Access', href: '#quick-access', icon: '⚡' },
    { id: 'announcements', label: 'Announcements', href: '#announcements', icon: '✉' },
    { id: 'alerts', label: 'Alerts', href: '#alerts', icon: '⚠' },
    { id: 'events', label: 'Upcoming Events', href: '#events', icon: '⏰' },
    { id: 'resources', label: 'Featured Resources', href: '#resources', icon: '★' },
    { id: 'directory', label: 'Directory', href: '#directory', icon: '☎' },
    { id: 'help', label: 'Help & Support', href: '#help', icon: '❓' },
]

export const QUICK_ACCESS_ITEMS: QuickAccessItem[] = [
    { id: 'qa-incident-manager', label: 'Incident Manager', href: 'x_snc_army_portal_incident_manager.do', icon: '⚑', description: 'Report and track incidents' },
    { id: 'qa-leave-request', label: 'Leave Request', href: '#leave-request', icon: '✈', description: 'Submit a leave request' },
    { id: 'qa-pay-inquiry', label: 'Pay Inquiry', href: '#pay-inquiry', icon: '$', description: 'Check pay and benefits' },
    { id: 'qa-training', label: 'Training Records', href: '#training', icon: '✎', description: 'View training history' },
    { id: 'qa-medical', label: 'Medical Readiness', href: '#medical', icon: '⚕', description: 'Medical readiness status' },
    { id: 'qa-directory', label: 'Unit Directory', href: '#directory', icon: '☎', description: 'Find unit contacts' },
]

export const ANNOUNCEMENTS: Announcement[] = [
    {
        id: 'ann-1',
        title: 'Updated Physical Fitness Test Standards',
        body: 'Revised scoring standards for the Army Combat Fitness Test go into effect next quarter. Review the updated event guide before your next assessment window.',
        publishedAt: '2026-08-14',
        author: 'G-3 Training Office',
        category: 'Training',
    },
    {
        id: 'ann-2',
        title: 'Open Enrollment for Tuition Assistance',
        body: 'Tuition Assistance enrollment for the upcoming term is now open. Submit requests through the Education Services portal before the deadline.',
        publishedAt: '2026-08-10',
        author: 'Education Services',
        category: 'Education',
    },
    {
        id: 'ann-3',
        title: 'Family Readiness Town Hall',
        body: 'A virtual town hall for families will cover PCS timelines, on-post housing updates, and the FY27 deployment schedule.',
        publishedAt: '2026-08-05',
        author: 'Family Readiness Group',
        category: 'Community',
    },
]

export const ALERTS: AlertItem[] = [
    {
        id: 'alert-1',
        title: 'Severe Weather Advisory',
        message: 'High winds and thunderstorms expected across the installation this afternoon. Secure loose equipment and outdoor training areas.',
        severity: 'critical',
        issuedAt: '2026-08-19T07:30:00Z',
        expiresAt: '2026-08-19T20:00:00Z',
    },
    {
        id: 'alert-2',
        title: 'Network Maintenance Window',
        message: 'Scheduled maintenance on the garrison network may cause intermittent access issues to self-service portals.',
        severity: 'medium',
        issuedAt: '2026-08-18T18:00:00Z',
        expiresAt: '2026-08-20T06:00:00Z',
    },
    {
        id: 'alert-3',
        title: 'Gate Closure — Main Access Road',
        message: 'The main access gate will be closed for construction; use the west gate for entry and exit.',
        severity: 'low',
        issuedAt: '2026-08-17T12:00:00Z',
    },
    {
        id: 'alert-4',
        title: 'Cybersecurity Awareness Reminder',
        message: 'Annual cybersecurity awareness training is due for all personnel by the end of the month.',
        severity: 'info',
        issuedAt: '2026-08-12T09:00:00Z',
    },
]

export const UPCOMING_EVENTS: UpcomingEvent[] = [
    {
        id: 'event-1',
        title: 'Change of Command Ceremony',
        startDate: '2026-08-22T09:00:00Z',
        location: 'Parade Field',
        description: 'Formal change of command ceremony for the brigade.',
    },
    {
        id: 'event-2',
        title: 'Family Readiness Town Hall',
        startDate: '2026-08-25T18:00:00Z',
        location: 'Virtual — MS Teams',
        description: 'Live Q&A covering PCS timelines and housing updates.',
    },
    {
        id: 'event-3',
        title: 'Combat Fitness Test Window Opens',
        startDate: '2026-09-02T06:00:00Z',
        endDate: '2026-09-13T18:00:00Z',
        location: 'Post Fitness Center',
    },
    {
        id: 'event-4',
        title: 'Labor Day Observance',
        startDate: '2026-09-07T00:00:00Z',
        location: 'Installation-wide',
        description: 'Federal holiday — administrative offices closed.',
    },
]

export const FEATURED_RESOURCES: FeaturedResource[] = [
    {
        id: 'res-1',
        title: 'Soldier Support Portal',
        description: 'Manage pay, benefits, and personnel records in one place.',
        href: '#soldier-support',
        icon: '♦',
        tag: 'HR',
    },
    {
        id: 'res-2',
        title: 'Army Training Network',
        description: 'Access training schedules, courses, and certifications.',
        href: '#training-network',
        icon: '✎',
        tag: 'Training',
    },
    {
        id: 'res-3',
        title: 'Family & MWR Programs',
        description: 'Explore recreation, childcare, and family support services.',
        href: '#mwr',
        icon: '☺',
        tag: 'Community',
    },
    {
        id: 'res-4',
        title: 'Veterans & Retirement Services',
        description: 'Plan your transition with benefits and retirement guidance.',
        href: 'https://www.va.gov',
        icon: '⚐',
        tag: 'Benefits',
    },
]
