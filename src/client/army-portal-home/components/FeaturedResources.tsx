import React from 'react'

import './FeaturedResources.css'

import type { FeaturedResource } from '../types'

interface FeaturedResourcesProps {
    resources: FeaturedResource[]
}

function isExternalLink(href: string): boolean {
    return href.startsWith('http://') || href.startsWith('https://')
}

export default function FeaturedResources({ resources }: FeaturedResourcesProps): React.JSX.Element {
    return (
        <section id="resources" className="portal-resources" aria-labelledby="resources-heading">
            <h2 id="resources-heading" className="portal-section-heading">Featured Resources</h2>
            <div className="portal-resources__grid">
                {resources.map((resource: FeaturedResource): React.JSX.Element => {
                    const external: boolean = isExternalLink(resource.href)
                    return (
                        <div key={resource.id} className="portal-resources__card">
                            <div className="portal-resources__card-header">
                                <span className="portal-resources__icon" aria-hidden="true">{resource.icon}</span>
                                {resource.tag !== undefined && (
                                    <span className="portal-tag">{resource.tag}</span>
                                )}
                            </div>
                            <h3 className="portal-resources__title">{resource.title}</h3>
                            <p className="portal-resources__description">{resource.description}</p>
                            <a
                                href={resource.href}
                                className="portal-resources__link"
                                target={external ? '_blank' : undefined}
                                rel={external ? 'noreferrer' : undefined}
                            >
                                Open
                            </a>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}
