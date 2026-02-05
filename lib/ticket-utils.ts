// Ticket number generation and management utilities

// In-memory counter for demo - in production, this would be persisted
let ticketCounter = 123 // Start from a realistic number

/**
 * Generate a unique ticket number in format: FD-2026-XXXXXX
 * FD = FlowDesk prefix
 * 2026 = Year
 * XXXXXX = 6-digit sequential number
 */
export function generateTicketNumber(): string {
  ticketCounter += 1
  const year = new Date().getFullYear()
  const paddedNumber = String(ticketCounter).padStart(6, "0")
  return `FD-${year}-${paddedNumber}`
}

/**
 * Get the current ticket counter value (for display purposes)
 */
export function getCurrentTicketCount(): number {
  return ticketCounter
}

/**
 * Reset ticket counter (for demo purposes only)
 */
export function resetTicketCounter(value: number = 0): void {
  ticketCounter = value
}

/**
 * Validate ticket number format
 */
export function isValidTicketNumber(ticketNo: string): boolean {
  const pattern = /^FD-\d{4}-\d{6}$/
  return pattern.test(ticketNo)
}

/**
 * Extract year from ticket number
 */
export function getTicketYear(ticketNo: string): number | null {
  const match = ticketNo.match(/^FD-(\d{4})-\d{6}$/)
  return match ? parseInt(match[1], 10) : null
}

/**
 * Extract sequence number from ticket number
 */
export function getTicketSequence(ticketNo: string): number | null {
  const match = ticketNo.match(/^FD-\d{4}-(\d{6})$/)
  return match ? parseInt(match[1], 10) : null
}
