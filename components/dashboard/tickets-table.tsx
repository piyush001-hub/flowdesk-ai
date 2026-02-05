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
import { PriorityBadge } from "@/components/dashboard/priority-badge"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { SourceBadge } from "@/components/dashboard/source-badge"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Ticket as TicketIcon, ChevronRight } from "lucide-react"
import type { Ticket } from "@/lib/mock-data"
import { formatDate } from "@/lib/mock-data"

interface TicketsTableProps {
  tickets: Ticket[]
}

export function TicketsTable({ tickets }: TicketsTableProps) {
  if (tickets.length === 0) {
    return (
      <EmptyState
        icon={TicketIcon}
        title="No tickets found"
        description="There are no tickets matching your current filters."
      />
    )
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            <TableHead className="w-[100px]">Ticket ID</TableHead>
            <TableHead className="w-[120px]">Source</TableHead>
            <TableHead>Intent</TableHead>
            <TableHead className="w-[140px]">Department</TableHead>
            <TableHead className="w-[100px]">Priority</TableHead>
            <TableHead className="w-[120px]">Status</TableHead>
            <TableHead className="w-[140px]">Created</TableHead>
            <TableHead className="w-[40px]" />
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.map((ticket) => (
            <TableRow key={ticket.id} className="group cursor-pointer transition-colors hover:bg-muted/50">
              <TableCell>
                <Link
                  href={`/tickets/${ticket.id}`}
                  className="font-medium text-primary hover:underline"
                >
                  {ticket.id}
                </Link>
              </TableCell>
              <TableCell>
                <SourceBadge source={ticket.source} />
              </TableCell>
              <TableCell>
                <span className="font-medium">{ticket.intent}</span>
              </TableCell>
              <TableCell>
                <span className="text-sm text-muted-foreground">
                  {ticket.department}
                </span>
              </TableCell>
              <TableCell>
                <PriorityBadge priority={ticket.priority} />
              </TableCell>
              <TableCell>
                <StatusBadge status={ticket.status} />
              </TableCell>
              <TableCell>
                <span className="text-sm text-muted-foreground">
                  {formatDate(ticket.createdAt)}
                </span>
              </TableCell>
              <TableCell>
                <Link
                  href={`/tickets/${ticket.id}`}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
