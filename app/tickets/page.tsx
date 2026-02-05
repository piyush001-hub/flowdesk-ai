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
import { Badge } from "@/components/ui/badge"
import { mockTickets } from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"
import { Ticket, TicketCheck, Clock, AlertTriangle } from "lucide-react"

export default function TicketsPage() {
  const { user } = useAuth()
  const [filters, setFilters] = useState<TicketFilters>({
    search: "",
    priority: "all",
    status: "all",
    source: "all",
    department: "all",
  })

  // For demo purposes, we'll show tickets that match the logged-in user's email
  // or show all if user is new (no matching tickets yet)
  const userTickets = useMemo(() => {
    if (!user) return []
    
    // Check if any tickets match the logged-in user
    const matchingTickets = mockTickets.filter(
      (ticket) => ticket.userEmail.toLowerCase() === user.email.toLowerCase()
    )
    
    // If no matching tickets, show first 3 tickets as demo (simulating user's tickets)
    if (matchingTickets.length === 0) {
      return mockTickets.slice(0, 3).map((ticket) => ({
        ...ticket,
        userName: user.name,
        userEmail: user.email,
      }))
    }
    
    return matchingTickets
  }, [user])

  // Apply filters to user's tickets
  const filteredTickets = useMemo(() => {
    return userTickets.filter((ticket) => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch =
          ticket.ticketNo.toLowerCase().includes(searchLower) ||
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
  }, [userTickets, filters])

  // Calculate stats for user's tickets
  const stats = useMemo(() => {
    const total = userTickets.length
    const open = userTickets.filter((t) => t.status === "Open").length
    const inProgress = userTickets.filter((t) => t.status === "In Progress").length
    const highPriority = userTickets.filter((t) => t.priority === "High").length
    return { total, open, inProgress, highPriority }
  }, [userTickets])

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Page Header */}
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Your Active Support Requests</h1>
            <p className="text-muted-foreground">
              Track all your IT support tickets in one place
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="card-hover">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/15 to-indigo-500/15">
                    <Ticket className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.total}</p>
                    <p className="text-xs text-muted-foreground">Total Tickets</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-blue-50">
                    <TicketCheck className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.open}</p>
                    <p className="text-xs text-muted-foreground">Open</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-amber-100 to-amber-50">
                    <Clock className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.inProgress}</p>
                    <p className="text-xs text-muted-foreground">In Progress</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="card-hover">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-100 to-red-50">
                    <AlertTriangle className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.highPriority}</p>
                    <p className="text-xs text-muted-foreground">High Priority</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Filter Your Tickets</CardTitle>
            </CardHeader>
            <CardContent>
              <TicketFiltersBar filters={filters} onFiltersChange={setFilters} />
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <p className="text-sm text-muted-foreground">
                Showing{" "}
                <span className="font-medium text-foreground">
                  {filteredTickets.length}
                </span>{" "}
                of{" "}
                <span className="font-medium text-foreground">
                  {userTickets.length}
                </span>{" "}
                tickets
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                <span className="mr-1 h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Updates
              </Badge>
            </div>
          </div>

          {/* Tickets Table */}
          <TicketsTable tickets={filteredTickets} />
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
