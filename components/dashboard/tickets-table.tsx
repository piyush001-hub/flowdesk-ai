"use client"

import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PriorityBadge } from "@/components/dashboard/priority-badge"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Ticket as TicketIcon, Eye, Phone, Mail, MessageCircle, Bot } from "lucide-react"
import type { Ticket } from "@/lib/mock-data"

interface TicketsTableProps {
  tickets: Ticket[]
}

export function TicketsTable({ tickets }: TicketsTableProps) {
  if (tickets.length === 0) {
    return (
      <EmptyState
        icon={TicketIcon}
        title="No tickets found"
        description="You haven't raised any support tickets yet. Use the chatbot or contact IT when you need help."
      />
    )
  }

  // Format phone number for WhatsApp link (remove + and spaces)
  const formatWhatsAppNumber = (phone: string) => {
    return phone.replace(/[+\s-]/g, "")
  }

  return (
    <TooltipProvider>
      <div className="rounded-lg border bg-card overflow-hidden">
        {/* Priority explanation */}
        <div className="flex items-center gap-2 px-4 py-2 bg-muted/30 border-b text-xs text-muted-foreground">
          <Bot className="h-3.5 w-3.5 text-primary" />
          <span>Priority is auto-detected by AI based on issue impact</span>
        </div>
        
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[130px]">Ticket No</TableHead>
              <TableHead>Problem</TableHead>
              <TableHead className="w-[100px]">Category</TableHead>
              <TableHead className="w-[100px]">Priority</TableHead>
              <TableHead className="w-[110px]">Status</TableHead>
              <TableHead className="w-[140px]">Assigned To</TableHead>
              <TableHead className="w-[120px]">Contact</TableHead>
              <TableHead className="w-[80px]">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket.id} className="group">
                <TableCell>
                  <span className="font-mono text-xs font-medium text-primary">
                    {ticket.ticketNo}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="max-w-[200px]">
                    <p className="font-medium truncate">{ticket.intent}</p>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">
                    {ticket.category || ticket.department}
                  </span>
                </TableCell>
                <TableCell>
                  <PriorityBadge priority={ticket.priority} />
                </TableCell>
                <TableCell>
                  <StatusBadge status={ticket.status} />
                </TableCell>
                <TableCell>
                  <span className="text-sm font-medium">
                    {ticket.assignedStaff?.name || "Unassigned"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {/* WhatsApp */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href={`https://wa.me/${formatWhatsAppNumber(ticket.assignedStaff?.phone || "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-emerald-100 text-emerald-600 transition-colors"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>WhatsApp {ticket.assignedStaff?.name}</p>
                      </TooltipContent>
                    </Tooltip>
                    
                    {/* Call */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href={`tel:${ticket.assignedStaff?.phone}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-blue-100 text-blue-600 transition-colors"
                        >
                          <Phone className="h-4 w-4" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Call {ticket.assignedStaff?.phone}</p>
                      </TooltipContent>
                    </Tooltip>
                    
                    {/* Email */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <a
                          href={`mailto:${ticket.assignedStaff?.email}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-amber-100 text-amber-600 transition-colors"
                        >
                          <Mail className="h-4 w-4" />
                        </a>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Email {ticket.assignedStaff?.email}</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </TableCell>
                <TableCell>
                  <Link href={`/tickets/${ticket.id}`}>
                    <Button variant="ghost" size="sm" className="h-8 px-2">
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        
        {/* Footer message */}
        <div className="px-4 py-3 bg-muted/20 border-t text-xs text-muted-foreground text-center">
          Showing all tickets raised using your account
        </div>
      </div>
    </TooltipProvider>
  )
}
