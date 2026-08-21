import React from 'react'

import './TopBanner.css'

import type { BannerQuickLink } from '../types/banner'

interface TopBannerProps {
    links: BannerQuickLink[]
}

export default function TopBanner({ links }: TopBannerProps): React.JSX.Element {
    return (
        <header className="portal-top-banner" role="banner">
            <div className="portal-top-banner__brand">
                <span className="portal-top-banner__mark" aria-hidden="true">
                    ★
                </span>
                <div>
                    <div className="portal-top-banner__title">Army Portal</div>
                    <div className="portal-top-banner__subtitle">U.S. Army</div>
                </div>
            </div>
            <nav className="portal-top-banner__links" aria-label="Quick links">
                {links.map(
                    (link: BannerQuickLink): React.JSX.Element => (
                        <a key={link.id} href={link.href} className="portal-top-banner__link">
                            {link.label}
                        </a>
                    ),
                )}
            </nav>
        </header>
    )
}
