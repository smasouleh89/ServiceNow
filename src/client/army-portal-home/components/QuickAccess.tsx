import React from 'react'

import './QuickAccess.css'

import type { QuickAccessItem } from '../types'

interface QuickAccessProps {
    items: QuickAccessItem[]
}

export default function QuickAccess({ items }: QuickAccessProps): React.JSX.Element {
    return (
        <section id="quick-access" className="portal-quick-access" aria-labelledby="quick-access-heading">
            <h2 id="quick-access-heading" className="portal-section-heading">Quick Access</h2>
            <div className="portal-quick-access__grid">
                {items.map((item: QuickAccessItem): React.JSX.Element => (
                    <a key={item.id} href={item.href} className="portal-quick-access__card">
                        <span className="portal-quick-access__icon" aria-hidden="true">{item.icon}</span>
                        <span className="portal-quick-access__label">{item.label}</span>
                        {item.description !== undefined && (
                            <span className="portal-quick-access__description">{item.description}</span>
                        )}
                    </a>
                ))}
            </div>
        </section>
    )
}
