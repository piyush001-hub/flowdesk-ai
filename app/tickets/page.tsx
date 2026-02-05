"use client"

import { useState, useMemo } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AuthGuard } from "@/components/auth-guard"
import { TicketsTable } from "@/components/dashboard/tickets-table"
import {
  TicketFiltersBar,
  type TicketFilters,
} from "@/components/dashboard/ticket-filters"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { mockTickets } from "@/lib/mock-data"

export default function TicketsPage() {
  const [filters, setFilters] = useState<TicketFilters>({
    search: "",
    priority: "all",
    status: "all",
    source: "all",
    department: "all",
  })

  // Filter tickets based on current filters
  const filteredTickets = useMemo(() => {
    return mockTickets.filter((ticket) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch =
          ticket.id.toLowerCase().includes(searchLower) ||
          ticket.intent.toLowerCase().includes(searchLower) ||
          ticket.department.toLowerCase().includes(searchLower) ||
          ticket.rawMessage.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      // Priority filter
      if (filters.priority !== "all" && ticket.priority !== filters.priority) {
        return false
      }

      // Status filter
      if (filters.status !== "all" && ticket.status !== filters.status) {
        return false
      }

      // Source filter
      if (filters.source !== "all" && ticket.source !== filters.source) {
        return false
      }

      // Department filter
      if (
        filters.department !== "all" &&
        ticket.department !== filters.department
      ) {
        return false
      }

      return true
    })
  }, [filters])

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-2xl font-bold tracking-tight">All Tickets</h1>
            <p className="text-muted-foreground">
              Every issue is being tracked and handled by our team
            </p>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <TicketFiltersBar filters={filters} onFiltersChange={setFilters} />
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filteredTickets.length}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {mockTickets.length}
              </span>{" "}
              tickets
            </p>
          </div>

          {/* Tickets Table */}
          <TicketsTable tickets={filteredTickets} />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
