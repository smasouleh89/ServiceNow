export type VirtualAgentSender = 'user' | 'agent'

export interface VirtualAgentMessage {
    id: string
    sender: VirtualAgentSender
    text: string
    timestamp: string // ISO 8601
}
