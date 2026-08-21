import React from 'react'

import './NavigationPane.css'

import type { NavItem } from '../types'

interface NavigationPaneProps {
    items: NavItem[]
    activeItemId?: string
}

function getNavItemClassName(item: NavItem, activeItemId?: string): string {
    const isActive: boolean = activeItemId !== undefined ? item.id === activeItemId : Boolean(item.isActive)
    return isActive ? 'portal-nav__link portal-nav__link--active' : 'portal-nav__link'
}

export default function NavigationPane({ items, activeItemId }: NavigationPaneProps): React.JSX.Element {
    return (
        <nav className="portal-nav" aria-label="Primary">
            <ul className="portal-nav__list">
                {items.map((item: NavItem): React.JSX.Element => (
                    <li key={item.id} className="portal-nav__item">
                        <a href={item.href} className={getNavItemClassName(item, activeItemId)}>
                            <span className="portal-nav__icon" aria-hidden="true">{item.icon}</span>
                            <span className="portal-nav__label">{item.label}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
