// Mock data for FlowDesk AI IT Support Automation Dashboard

export type TicketSource = "Email" | "WhatsApp" | "Chatbot"
export type TicketPriority = "Low" | "Medium" | "High"
export type TicketStatus = "Open" | "In Progress" | "Resolved" | "Closed"
export type Department = "IT Support" | "Network" | "Security" | "Hardware" | "Software"

export interface AssignedStaff {
  name: string
  phone: string
  email: string
  department: string
  location: string
}

export interface Ticket {
  id: string
  ticketNo: string // Format: FD-2026-XXXXXX
  userName: string
  userEmail: string
  source: TicketSource
  intent: string
  category: string // Network / Internet / Hardware / Software
  department: Department
  priority: TicketPriority
  status: TicketStatus
  rawMessage: string
  entities: Record<string, string>
  priorityExplanation: string
  assignedStaff: AssignedStaff
  solution?: string
  createdAt: string
  updatedAt: string
  resolvedAt?: string
  timeline: TimelineEvent[]
}

export interface TimelineEvent {
  id: string
  action: string
  description: string
  timestamp: string
  metadata?: Record<string, unknown>
}

export interface AILogEntry {
  id: string
  timestamp: string
  actionType: "Intent Extraction" | "Routing" | "Ticket Created" | "Entity Recognition" | "Priority Assignment"
  ticketId?: string
  input: string
  output: Record<string, unknown>
  processingTime: number
}

export interface DashboardStats {
  totalTickets: number
  openTickets: number
  highPriorityTickets: number
  avgResolutionTime: string
}

// Mock Tickets Data
export const mockTickets: Ticket[] = [
  {
    id: "TKT-001",
    ticketNo: "FD-2026-000124",
    userName: "Rahul Sharma",
    userEmail: "rahul.sharma@company.com",
    source: "Email",
    intent: "Password Reset",
    category: "Software",
    department: "IT Support",
    priority: "High",
    assignedStaff: {
      name: "Amit Verma",
      phone: "+919876543210",
      email: "amit.verma@company.com",
      department: "IT Support",
      location: "Mumbai Office - Floor 3"
    },
    status: "Open",
    rawMessage: "Hi, I've been locked out of my account for the past 2 hours and I have an urgent client presentation in 30 minutes. I've tried resetting my password but the email never arrives. Please help ASAP!",
    entities: {
      issue_type: "Account Lockout",
      urgency_indicator: "urgent client presentation",
      duration: "2 hours",
      attempted_solution: "password reset email"
    },
    priorityExplanation: "Marked as HIGH priority due to: (1) User mentioned 'urgent' and 'ASAP', (2) Business impact - client presentation imminent, (3) Issue duration exceeds 1 hour, (4) Multiple failed self-service attempts detected.",
    createdAt: "2025-02-05T09:15:00Z",
    updatedAt: "2025-02-05T09:15:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "Message received and analyzed", timestamp: "2025-02-05T09:15:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: Password Reset / Account Lockout", timestamp: "2025-02-05T09:15:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted urgency indicators and context", timestamp: "2025-02-05T09:15:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned HIGH priority based on urgency analysis", timestamp: "2025-02-05T09:15:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to IT Support department", timestamp: "2025-02-05T09:15:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-001 created successfully", timestamp: "2025-02-05T09:15:05Z" }
    ]
  },
  {
    id: "TKT-002",
    ticketNo: "FD-2026-000125",
    userName: "Priya Patel",
    userEmail: "priya.patel@company.com",
    source: "WhatsApp",
    intent: "VPN Connection Issue",
    category: "Network",
    department: "Network",
    priority: "Medium",
    assignedStaff: {
      name: "Sneha Kapoor",
      phone: "+919876543211",
      email: "sneha.kapoor@company.com",
      department: "Network",
      location: "Pune Office - Floor 2"
    },
    status: "In Progress",
    rawMessage: "My VPN keeps disconnecting every few minutes when I'm working from home. It started happening after the latest update. Makes it hard to access the company files.",
    entities: {
      issue_type: "VPN Connectivity",
      trigger: "latest update",
      frequency: "every few minutes",
      impact: "file access disruption"
    },
    priorityExplanation: "Marked as MEDIUM priority: (1) Affects work productivity but not completely blocked, (2) Intermittent issue - not complete outage, (3) Workaround possible through alternative methods.",
    createdAt: "2025-02-05T08:30:00Z",
    updatedAt: "2025-02-05T09:00:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "WhatsApp message received", timestamp: "2025-02-05T08:30:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: VPN Connection Issue", timestamp: "2025-02-05T08:30:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted technical details and impact", timestamp: "2025-02-05T08:30:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned MEDIUM priority", timestamp: "2025-02-05T08:30:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to Network department", timestamp: "2025-02-05T08:30:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-002 created", timestamp: "2025-02-05T08:30:05Z" }
    ]
  },
  {
    id: "TKT-003",
    ticketNo: "FD-2026-000126",
    userName: "Amit Kumar",
    userEmail: "amit.kumar@company.com",
    source: "Chatbot",
    intent: "Software Installation",
    category: "Software",
    department: "Software",
    priority: "Low",
    assignedStaff: {
      name: "Raj Malhotra",
      phone: "+919876543212",
      email: "raj.malhotra@company.com",
      department: "Software",
      location: "Delhi Office - Floor 1"
    },
    status: "Resolved",
    rawMessage: "Hello, I would like to request installation of Adobe Creative Suite on my workstation. My employee ID is EMP-4521. No rush, whenever you have time is fine.",
    entities: {
      software_name: "Adobe Creative Suite",
      employee_id: "EMP-4521",
      urgency: "low - no rush"
    },
    priorityExplanation: "Marked as LOW priority: (1) User explicitly stated 'no rush', (2) Standard software request - not blocking work, (3) No immediate business impact identified.",
    createdAt: "2025-02-05T07:45:00Z",
    updatedAt: "2025-02-05T10:30:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "Chatbot conversation processed", timestamp: "2025-02-05T07:45:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: Software Installation Request", timestamp: "2025-02-05T07:45:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted software name and employee ID", timestamp: "2025-02-05T07:45:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned LOW priority based on user indication", timestamp: "2025-02-05T07:45:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to Software department", timestamp: "2025-02-05T07:45:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-003 created", timestamp: "2025-02-05T07:45:05Z" }
    ]
  },
  {
    id: "TKT-004",
    ticketNo: "FD-2026-000127",
    userName: "Neha Gupta",
    userEmail: "neha.gupta@company.com",
    source: "Email",
    intent: "Security Breach Report",
    category: "Network",
    department: "Security",
    priority: "High",
    assignedStaff: {
      name: "Vikram Singh",
      phone: "+919876543213",
      email: "vikram.singh@company.com",
      department: "Security",
      location: "Mumbai Office - Floor 5"
    },
    status: "Open",
    rawMessage: "URGENT: I received a suspicious email that looked like it was from our CEO asking me to wire money. I didn't click anything but I'm worried. The email address looked slightly different. This could be a phishing attack targeting our company.",
    entities: {
      threat_type: "Phishing Attempt",
      impersonation_target: "CEO",
      action_requested: "wire transfer",
      user_action: "no interaction"
    },
    priorityExplanation: "Marked as HIGH priority: (1) Potential security breach/phishing attack, (2) Executive impersonation detected, (3) Financial fraud attempt, (4) Could indicate broader campaign targeting organization.",
    createdAt: "2025-02-05T10:00:00Z",
    updatedAt: "2025-02-05T10:00:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "Urgent email flagged for immediate processing", timestamp: "2025-02-05T10:00:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: Security Breach Report", timestamp: "2025-02-05T10:00:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted threat indicators and attack pattern", timestamp: "2025-02-05T10:00:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned HIGH priority - security threat", timestamp: "2025-02-05T10:00:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to Security department with alert", timestamp: "2025-02-05T10:00:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-004 created with security flag", timestamp: "2025-02-05T10:00:05Z" }
    ]
  },
  {
    id: "TKT-005",
    ticketNo: "FD-2026-000128",
    userName: "Vikram Singh",
    userEmail: "vikram.singh@company.com",
    source: "WhatsApp",
    intent: "Hardware Replacement",
    category: "Hardware",
    department: "Hardware",
    priority: "Medium",
    assignedStaff: {
      name: "Priya Sharma",
      phone: "+919876543214",
      email: "priya.sharma@company.com",
      department: "Hardware",
      location: "Pune Office - Floor 1"
    },
    status: "Open",
    rawMessage: "My laptop keyboard has several keys that stopped working - the 'E', 'T', and spacebar. Currently using an external keyboard but need this fixed when possible.",
    entities: {
      hardware_type: "Laptop Keyboard",
      affected_keys: "E, T, spacebar",
      workaround: "external keyboard"
    },
    priorityExplanation: "Marked as MEDIUM priority: (1) Hardware failure confirmed, (2) User has workaround in place, (3) Affects productivity but not blocking work.",
    createdAt: "2025-02-05T08:00:00Z",
    updatedAt: "2025-02-05T08:00:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "WhatsApp message received", timestamp: "2025-02-05T08:00:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: Hardware Replacement", timestamp: "2025-02-05T08:00:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted hardware details and current status", timestamp: "2025-02-05T08:00:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned MEDIUM priority", timestamp: "2025-02-05T08:00:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to Hardware department", timestamp: "2025-02-05T08:00:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-005 created", timestamp: "2025-02-05T08:00:05Z" }
    ]
  },
  {
    id: "TKT-006",
    ticketNo: "FD-2026-000129",
    userName: "Ananya Reddy",
    userEmail: "ananya.reddy@company.com",
    source: "Chatbot",
    intent: "Network Access Request",
    category: "Network",
    department: "Network",
    priority: "Low",
    assignedStaff: {
      name: "Karan Mehta",
      phone: "+919876543215",
      email: "karan.mehta@company.com",
      department: "Network",
      location: "Delhi Office - Floor 3"
    },
    status: "Closed",
    rawMessage: "I need access to the shared drive for the marketing team. I'm a new hire starting next Monday. My manager is Sarah Johnson from the Marketing department.",
    entities: {
      request_type: "Share Drive Access",
      department: "Marketing",
      manager: "Sarah Johnson",
      start_date: "next Monday"
    },
    priorityExplanation: "Marked as LOW priority: (1) New hire onboarding - planned request, (2) Start date is future - time available, (3) Standard access provisioning.",
    createdAt: "2025-02-04T14:00:00Z",
    updatedAt: "2025-02-05T09:00:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "Chatbot conversation processed", timestamp: "2025-02-04T14:00:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: Network Access Request", timestamp: "2025-02-04T14:00:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted access details and manager info", timestamp: "2025-02-04T14:00:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned LOW priority - advance request", timestamp: "2025-02-04T14:00:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to Network department", timestamp: "2025-02-04T14:00:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-006 created", timestamp: "2025-02-04T14:00:05Z" }
    ]
  },
  {
id: "TKT-007",
  ticketNo: "FD-2026-000130",
  userName: "Sanjay Mehta",
  userEmail: "sanjay.mehta@company.com",
  source: "Email",
  intent: "Application Error",
  category: "Software",
  department: "Software",
  priority: "High",
  assignedStaff: {
    name: "Deepa Nair",
    phone: "+919876543216",
    email: "deepa.nair@company.com",
    department: "Software",
    location: "Mumbai Office - Floor 2"
  },
    status: "In Progress",
    rawMessage: "The CRM system is completely down for our entire sales team. We cannot access any customer data or log any calls. This is affecting 50+ users and we have deals closing today!",
    entities: {
      application: "CRM System",
      impact_scope: "50+ users",
      business_impact: "deal closures today",
      severity: "complete outage"
    },
    priorityExplanation: "Marked as HIGH priority: (1) Complete system outage, (2) Large user impact (50+), (3) Direct revenue impact - deals closing today, (4) Business-critical application.",
    createdAt: "2025-02-05T09:45:00Z",
    updatedAt: "2025-02-05T10:15:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "Urgent email processed", timestamp: "2025-02-05T09:45:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: Application Error - Critical", timestamp: "2025-02-05T09:45:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted impact scope and business criticality", timestamp: "2025-02-05T09:45:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned HIGH priority - critical outage", timestamp: "2025-02-05T09:45:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to Software department with escalation", timestamp: "2025-02-05T09:45:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-007 created with critical flag", timestamp: "2025-02-05T09:45:05Z" }
    ]
  },
  {
id: "TKT-008",
  ticketNo: "FD-2026-000131",
  userName: "Kavita Joshi",
  userEmail: "kavita.joshi@company.com",
  source: "WhatsApp",
  intent: "Printer Issue",
  category: "Hardware",
  assignedStaff: {
    name: "Rahul Desai",
    phone: "+919876543217",
    email: "rahul.desai@company.com",
    department: "Hardware",
    location: "Pune Office - Floor 3"
  },
    department: "Hardware",
    priority: "Low",
    status: "Open",
    rawMessage: "The printer on the 3rd floor (near the break room) is showing a paper jam error but I checked and there's no paper stuck. Can someone take a look when they get a chance?",
    entities: {
      hardware_type: "Printer",
      location: "3rd floor, near break room",
      error_type: "paper jam (false positive)"
    },
    priorityExplanation: "Marked as LOW priority: (1) Shared resource - alternative printers available, (2) Non-urgent language used, (3) No immediate business impact.",
    createdAt: "2025-02-05T07:30:00Z",
    updatedAt: "2025-02-05T07:30:00Z",
    timeline: [
      { id: "1", action: "NLP Processing", description: "WhatsApp message received", timestamp: "2025-02-05T07:30:00Z" },
      { id: "2", action: "Intent Extraction", description: "Identified intent: Printer Issue", timestamp: "2025-02-05T07:30:01Z" },
      { id: "3", action: "Entity Recognition", description: "Extracted location and error details", timestamp: "2025-02-05T07:30:02Z" },
      { id: "4", action: "Priority Assignment", description: "Assigned LOW priority", timestamp: "2025-02-05T07:30:03Z" },
      { id: "5", action: "Routing", description: "Auto-routed to Hardware department", timestamp: "2025-02-05T07:30:04Z" },
      { id: "6", action: "Ticket Created", description: "Ticket TKT-008 created", timestamp: "2025-02-05T07:30:05Z" }
    ]
  }
]

// Mock AI Logs
export const mockAILogs: AILogEntry[] = [
  {
    id: "LOG-001",
    timestamp: "2025-02-05T10:00:05Z",
    actionType: "Ticket Created",
    ticketId: "TKT-004",
    input: "Security breach report from email channel",
    output: {
      ticket_id: "TKT-004",
      status: "created",
      department: "Security",
      priority: "High",
      auto_escalated: true
    },
    processingTime: 145
  },
  {
    id: "LOG-002",
    timestamp: "2025-02-05T10:00:03Z",
    actionType: "Priority Assignment",
    ticketId: "TKT-004",
    input: "Analyzing urgency indicators and threat level",
    output: {
      assigned_priority: "High",
      confidence: 0.95,
      factors: ["security_threat", "executive_impersonation", "financial_risk"],
      escalation_required: true
    },
    processingTime: 89
  },
  {
    id: "LOG-003",
    timestamp: "2025-02-05T10:00:02Z",
    actionType: "Entity Recognition",
    ticketId: "TKT-004",
    input: "URGENT: I received a suspicious email that looked like it was from our CEO...",
    output: {
      entities: {
        threat_type: "Phishing Attempt",
        impersonation_target: "CEO",
        action_requested: "wire transfer",
        user_action: "no interaction"
      },
      confidence: 0.92
    },
    processingTime: 156
  },
  {
    id: "LOG-004",
    timestamp: "2025-02-05T10:00:01Z",
    actionType: "Intent Extraction",
    ticketId: "TKT-004",
    input: "URGENT: I received a suspicious email that looked like it was from our CEO asking me to wire money...",
    output: {
      primary_intent: "Security Breach Report",
      secondary_intents: ["Phishing Report", "Fraud Alert"],
      confidence: 0.97,
      keywords: ["suspicious", "CEO", "wire money", "phishing"]
    },
    processingTime: 120
  },
  {
    id: "LOG-005",
    timestamp: "2025-02-05T09:45:05Z",
    actionType: "Ticket Created",
    ticketId: "TKT-007",
    input: "CRM outage report from email channel",
    output: {
      ticket_id: "TKT-007",
      status: "created",
      department: "Software",
      priority: "High",
      affected_users: 50
    },
    processingTime: 138
  },
  {
    id: "LOG-006",
    timestamp: "2025-02-05T09:45:03Z",
    actionType: "Priority Assignment",
    ticketId: "TKT-007",
    input: "Analyzing business impact and user scope",
    output: {
      assigned_priority: "High",
      confidence: 0.98,
      factors: ["complete_outage", "large_user_impact", "revenue_impact"],
      sla_category: "critical"
    },
    processingTime: 95
  },
  {
    id: "LOG-007",
    timestamp: "2025-02-05T09:15:05Z",
    actionType: "Ticket Created",
    ticketId: "TKT-001",
    input: "Password reset request from email channel",
    output: {
      ticket_id: "TKT-001",
      status: "created",
      department: "IT Support",
      priority: "High"
    },
    processingTime: 142
  },
  {
    id: "LOG-008",
    timestamp: "2025-02-05T09:15:01Z",
    actionType: "Intent Extraction",
    ticketId: "TKT-001",
    input: "Hi, I've been locked out of my account for the past 2 hours...",
    output: {
      primary_intent: "Password Reset",
      secondary_intents: ["Account Lockout", "Access Issue"],
      confidence: 0.94,
      keywords: ["locked out", "password", "urgent", "ASAP"]
    },
    processingTime: 115
  },
  {
    id: "LOG-009",
    timestamp: "2025-02-05T08:30:04Z",
    actionType: "Routing",
    ticketId: "TKT-002",
    input: "VPN connectivity issue - determining department",
    output: {
      selected_department: "Network",
      confidence: 0.91,
      alternative_departments: ["IT Support"],
      routing_reason: "VPN and connectivity issues handled by Network team"
    },
    processingTime: 78
  },
  {
    id: "LOG-010",
    timestamp: "2025-02-05T08:00:02Z",
    actionType: "Entity Recognition",
    ticketId: "TKT-005",
    input: "My laptop keyboard has several keys that stopped working...",
    output: {
      entities: {
        hardware_type: "Laptop Keyboard",
        affected_keys: ["E", "T", "spacebar"],
        workaround: "external keyboard"
      },
      confidence: 0.89
    },
    processingTime: 134
  },
  {
    id: "LOG-011",
    timestamp: "2025-02-05T07:45:03Z",
    actionType: "Priority Assignment",
    ticketId: "TKT-003",
    input: "Analyzing software installation request priority",
    output: {
      assigned_priority: "Low",
      confidence: 0.96,
      factors: ["user_indicated_no_rush", "standard_request", "no_blocking_impact"],
      sla_category: "standard"
    },
    processingTime: 82
  },
  {
    id: "LOG-012",
    timestamp: "2025-02-05T07:30:01Z",
    actionType: "Intent Extraction",
    ticketId: "TKT-008",
    input: "The printer on the 3rd floor is showing a paper jam error...",
    output: {
      primary_intent: "Printer Issue",
      secondary_intents: ["Hardware Maintenance"],
      confidence: 0.93,
      keywords: ["printer", "paper jam", "error"]
    },
    processingTime: 108
  }
]

// Mock Dashboard Stats
export const mockDashboardStats: DashboardStats = {
  totalTickets: 156,
  openTickets: 23,
  highPriorityTickets: 8,
  avgResolutionTime: "2.4 hrs"
}

// Recent Activity for Dashboard
export interface ActivityItem {
  id: string
  type: "ticket_created" | "ticket_resolved" | "priority_escalated" | "ai_processing"
  message: string
  timestamp: string
  ticketId?: string
}

export const mockRecentActivity: ActivityItem[] = [
  {
    id: "ACT-001",
    type: "ticket_created",
    message: "New HIGH priority ticket created: Security Breach Report",
    timestamp: "2025-02-05T10:00:05Z",
    ticketId: "TKT-004"
  },
  {
    id: "ACT-002",
    type: "priority_escalated",
    message: "Ticket TKT-007 escalated to HIGH - CRM System Outage",
    timestamp: "2025-02-05T09:45:03Z",
    ticketId: "TKT-007"
  },
  {
    id: "ACT-003",
    type: "ticket_created",
    message: "New HIGH priority ticket: Password Reset (Urgent)",
    timestamp: "2025-02-05T09:15:05Z",
    ticketId: "TKT-001"
  },
  {
    id: "ACT-004",
    type: "ai_processing",
    message: "AI processed 12 messages in the last hour",
    timestamp: "2025-02-05T09:00:00Z"
  },
  {
    id: "ACT-005",
    type: "ticket_resolved",
    message: "Ticket TKT-003 resolved: Software Installation Complete",
    timestamp: "2025-02-05T08:45:00Z",
    ticketId: "TKT-003"
  },
  {
    id: "ACT-006",
    type: "ticket_created",
    message: "New MEDIUM priority ticket: VPN Connection Issue",
    timestamp: "2025-02-05T08:30:05Z",
    ticketId: "TKT-002"
  },
  {
    id: "ACT-007",
    type: "ticket_created",
    message: "New MEDIUM priority ticket: Hardware Replacement",
    timestamp: "2025-02-05T08:00:05Z",
    ticketId: "TKT-005"
  },
  {
    id: "ACT-008",
    type: "ai_processing",
    message: "AI routing accuracy: 98.2% (last 24 hours)",
    timestamp: "2025-02-05T07:00:00Z"
  }
]

// Helper function to get ticket by ID
export function getTicketById(id: string): Ticket | undefined {
  return mockTickets.find(ticket => ticket.id === id)
}

// Helper function to format date
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  })
}

// Helper function to format relative time
export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return "Just now"
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  return `${diffDays}d ago`
}
