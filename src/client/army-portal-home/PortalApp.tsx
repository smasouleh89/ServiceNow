import React from 'react'

import './theme.css'
import './PortalApp.css'

import NavigationPane from './components/NavigationPane'
import QuickAccess from './components/QuickAccess'
import Announcements from './components/Announcements'
import Alerts from './components/Alerts'
import UpcomingEvents from './components/UpcomingEvents'
import FeaturedResources from './components/FeaturedResources'
import VirtualAgentWidget from '../components/VirtualAgentWidget'
import TopBanner from '../components/TopBanner'
import { BANNER_QUICK_LINKS } from '../config/bannerQuickLinks'

import {
    NAV_ITEMS,
    QUICK_ACCESS_ITEMS,
    ANNOUNCEMENTS,
    ALERTS,
    UPCOMING_EVENTS,
    FEATURED_RESOURCES,
} from './data/mockPortalData'

export default function PortalApp(): React.JSX.Element {
    return (
        <div className="portal-shell">
            <TopBanner links={BANNER_QUICK_LINKS} />
            <NavigationPane items={NAV_ITEMS} />
            <main className="portal-main" id="home">
                <header className="portal-main__header">
                    <h1 className="portal-main__title">Army Portal</h1>
                    <p className="portal-main__subtitle">Your central hub for announcements, alerts, and resources.</p>
                </header>
                <QuickAccess items={QUICK_ACCESS_ITEMS} />
                <Announcements announcements={ANNOUNCEMENTS} />
                <Alerts alerts={ALERTS} />
                <UpcomingEvents events={UPCOMING_EVENTS} />
                <FeaturedResources resources={FEATURED_RESOURCES} />
            </main>
            <footer className="portal-classification-banner" role="contentinfo">
                UNCLASSIFIED // FOR DEMO PURPOSES ONLY
            </footer>

            <VirtualAgentWidget />
        </div>
    )
}
