import React, { useState } from 'react'
import './VirtualAgentWidget.css'
import type { VirtualAgentMessage } from './virtualAgentTypes'

const AGENT_NAME = 'Army Support'

const WELCOME_MESSAGE: VirtualAgentMessage = {
    id: 'welcome',
    sender: 'agent',
    text: `Hi, I'm ${AGENT_NAME}. How can I help you today?`,
    timestamp: new Date(0).toISOString(),
}

// Mock-only canned reply. No backend/API call is made here — this is a UI
// placeholder for a future live Virtual Agent integration.
const MOCK_REPLY_TEXT =
    `Thanks for your message. Live ${AGENT_NAME} chat is coming soon — for now this is a preview of the chat experience.`

export default function VirtualAgentWidget(): React.JSX.Element {
    const [isOpen, setIsOpen] = useState<boolean>(false)
    const [messages, setMessages] = useState<VirtualAgentMessage[]>([WELCOME_MESSAGE])
    const [inputValue, setInputValue] = useState<string>('')

    const toggleDrawer = (): void => {
        setIsOpen((previous) => !previous)
    }

    const closeDrawer = (): void => {
        setIsOpen(false)
    }

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>): void => {
        event.preventDefault()

        const trimmed = inputValue.trim()
        if (!trimmed) return

        const userMessage: VirtualAgentMessage = {
            id: `user-${messages.length}-${trimmed.length}`,
            sender: 'user',
            text: trimmed,
            timestamp: new Date().toISOString(),
        }

        setMessages((previous) => [...previous, userMessage])
        setInputValue('')

        // Simulate a reply so the mock feels like a real conversation.
        window.setTimeout(() => {
            setMessages((previous) => [
                ...previous,
                {
                    id: `agent-${previous.length}`,
                    sender: 'agent',
                    text: MOCK_REPLY_TEXT,
                    timestamp: new Date().toISOString(),
                },
            ])
        }, 600)
    }

    return (
        <div className="virtual-agent-widget">
            <button
                type="button"
                className="virtual-agent-fab"
                aria-label={isOpen ? `Close ${AGENT_NAME} chat` : `Open ${AGENT_NAME} chat`}
                aria-expanded={isOpen}
                onClick={toggleDrawer}
            >
                <span aria-hidden="true">💬</span>
            </button>

            <div
                className={`virtual-agent-drawer${isOpen ? ' is-open' : ''}`}
                role="dialog"
                aria-label={`${AGENT_NAME} chat`}
                aria-hidden={!isOpen}
            >
                <div className="virtual-agent-drawer__header">
                    <div>
                        <h2 className="virtual-agent-drawer__title">{AGENT_NAME}</h2>
                        <p className="virtual-agent-drawer__subtitle">Preview &mdash; not yet connected</p>
                    </div>
                    <button
                        type="button"
                        className="virtual-agent-drawer__close"
                        aria-label={`Close ${AGENT_NAME} chat`}
                        onClick={closeDrawer}
                    >
                        &times;
                    </button>
                </div>

                <div className="virtual-agent-drawer__messages">
                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`virtual-agent-message virtual-agent-message--${message.sender}`}
                        >
                            {message.text}
                        </div>
                    ))}
                </div>

                <form className="virtual-agent-drawer__composer" onSubmit={handleSubmit}>
                    <input
                        type="text"
                        className="virtual-agent-drawer__input"
                        placeholder="Type a message..."
                        aria-label={`Message to ${AGENT_NAME}`}
                        value={inputValue}
                        onChange={(event) => setInputValue(event.target.value)}
                    />
                    <button type="submit" className="virtual-agent-drawer__send" disabled={!inputValue.trim()}>
                        Send
                    </button>
                </form>
            </div>
        </div>
    )
}
