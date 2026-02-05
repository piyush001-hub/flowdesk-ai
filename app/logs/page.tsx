"use client"

import { useState, useMemo } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AuthGuard } from "@/components/auth-guard"
import { AILogEntryCard } from "@/components/dashboard/ai-log-entry"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { EmptyState } from "@/components/dashboard/empty-state"
import { Search, ScrollText, Sparkles } from "lucide-react"
import { AIActivityIndicator } from "@/components/dashboard/ai-activity-indicator"
import { mockAILogs, type AILogEntry } from "@/lib/mock-data"

type ActionType = AILogEntry["actionType"] | "all"

export default function LogsPage() {
  const [search, setSearch] = useState("")
  const [actionFilter, setActionFilter] = useState<ActionType>("all")

  // Filter logs based on search and action type
  const filteredLogs = useMemo(() => {
    return mockAILogs.filter((log) => {
      // Search filter
      if (search) {
        const searchLower = search.toLowerCase()
        const matchesSearch =
          log.id.toLowerCase().includes(searchLower) ||
          log.input.toLowerCase().includes(searchLower) ||
          (log.ticketId?.toLowerCase().includes(searchLower) ?? false) ||
          JSON.stringify(log.output).toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      // Action type filter
      if (actionFilter !== "all" && log.actionType !== actionFilter) {
        return false
      }

      return true
    })
  }, [search, actionFilter])

  // Get unique action types for filter dropdown
  const actionTypes = [
    "Intent Extraction",
    "Entity Recognition",
    "Priority Assignment",
    "Routing",
    "Ticket Created",
  ] as const

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">AI Processing Logs</h1>
              <p className="text-muted-foreground">
                Watch how our AI carefully understands and handles each request
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-primary/20 bg-gradient-to-r from-primary/5 to-indigo-500/5 px-4 py-2.5">
              <AIActivityIndicator status="processing" size="sm" />
              <div className="text-sm">
                <p className="font-medium text-foreground">Processing Active</p>
                <p className="text-xs text-muted-foreground">AI analyzing requests in real-time</p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                {/* Search */}
                <div className="relative flex-1 sm:max-w-xs">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search logs..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9"
                  />
                </div>

                {/* Action Type Filter */}
                <Select
                  value={actionFilter}
                  onValueChange={(value) => setActionFilter(value as ActionType)}
                >
                  <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Action Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Actions</SelectItem>
                    {actionTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Results Summary */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {filteredLogs.length}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {mockAILogs.length}
              </span>{" "}
              log entries
            </p>
          </div>

          {/* Logs List */}
          {filteredLogs.length === 0 ? (
            <Card>
              <CardContent className="py-8">
                <EmptyState
                  icon={ScrollText}
                  title="No logs found"
                  description="There are no logs matching your current filters."
                />
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {filteredLogs.map((log) => (
                <AILogEntryCard key={log.id} log={log} />
              ))}
            </div>
          )}
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
