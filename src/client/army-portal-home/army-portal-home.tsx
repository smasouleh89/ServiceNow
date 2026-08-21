import React from 'react'
import ReactDOM from 'react-dom/client'

import PortalApp from './PortalApp'

const rootElement: HTMLElement | null = document.getElementById('root')

if (rootElement !== null) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <PortalApp />
        </React.StrictMode>,
    )
}
