"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { HelpContactCard } from "@/components/dashboard/help-contact-card"
import { QuickAIAnswers } from "@/components/dashboard/quick-ai-answers"
import { InquirySection } from "@/components/dashboard/inquiry-section"
import { AuthGuard } from "@/components/auth-guard"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PriorityBadge } from "@/components/dashboard/priority-badge"
import { SourceBadge } from "@/components/dashboard/source-badge"
import {
  Ticket,
  TicketCheck,
  AlertTriangle,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import {
  mockDashboardStats,
  mockRecentActivity,
  mockTickets,
  formatRelativeTime,
} from "@/lib/mock-data"
import { useAuth } from "@/lib/auth-context"

export default function DashboardPage() {
  const { user } = useAuth()
  
  // Get the latest high priority tickets
  const highPriorityTickets = mockTickets
    .filter((t) => t.priority === "High" && t.status !== "Closed")
    .slice(0, 3)

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Page Header */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-balance">
                Welcome back{user ? `, ${user.name.split(" ")[0]}` : ""}
              </h1>
              <p className="text-muted-foreground">
                Your IT support dashboard - we&apos;ve got you covered
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/10 to-indigo-500/10 border border-primary/20 px-4 py-2 text-sm text-primary animate-ai-pulse">
              <div className="relative">
                <Sparkles className="h-4 w-4" />
                <div className="absolute inset-0 animate-ping">
                  <Sparkles className="h-4 w-4 opacity-50" />
                </div>
              </div>
              <span className="font-medium">AI Assistant Active</span>
            </div>
          </div>

          {/* Quick AI Answers Section */}
          <div data-ai-section>
            <QuickAIAnswers />
          </div>

          {/* Inquiry Section */}
          <InquirySection />

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatsCard
              title="Total Tickets"
              value={mockDashboardStats.totalTickets}
              icon={Ticket}
              variant="primary"
              trend={{ value: "+12% from last week", positive: true }}
            />
            <StatsCard
              title="Open Tickets"
              value={mockDashboardStats.openTickets}
              icon={TicketCheck}
              variant="default"
              trend={{ value: "4 require attention" }}
            />
            <StatsCard
              title="High Priority"
              value={mockDashboardStats.highPriorityTickets}
              icon={AlertTriangle}
              variant="warning"
              trend={{ value: "2 escalated today" }}
            />
            <StatsCard
              title="Avg. Resolution Time"
              value={mockDashboardStats.avgResolutionTime}
              icon={Clock}
              variant="success"
              trend={{ value: "-18% improvement", positive: true }}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-5">
            {/* Activity Feed - Takes 3 columns */}
            <div className="lg:col-span-3">
              <ActivityFeed activities={mockRecentActivity} />
            </div>

            {/* High Priority Tickets - Takes 2 columns */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-3">
                  <CardTitle className="text-base font-semibold">
                    High Priority Tickets
                  </CardTitle>
                  <Link
                    href="/tickets?priority=High"
                    className="flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    View all
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </CardHeader>
                <CardContent className="space-y-4">
                  {highPriorityTickets.length === 0 ? (
                    <p className="py-4 text-center text-sm text-muted-foreground">
                      No high priority tickets
                    </p>
                  ) : (
                    highPriorityTickets.map((ticket) => (
                      <Link
                        key={ticket.id}
                        href={`/tickets/${ticket.id}`}
                        className="block rounded-lg border p-3 transition-colors hover:bg-muted/50"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-mono text-muted-foreground">
                                {ticket.ticketNo}
                              </span>
                              <PriorityBadge priority={ticket.priority} />
                            </div>
                            <p className="text-sm font-medium">{ticket.intent}</p>
                            <p className="text-xs text-muted-foreground">
                              {ticket.department} •{" "}
                              {formatRelativeTime(ticket.createdAt)}
                            </p>
                          </div>
                          <SourceBadge source={ticket.source} showLabel={false} />
                        </div>
                      </Link>
                    ))
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* AI Performance Summary & Help Card */}
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2 card-hover">
              <CardHeader className="pb-3">
                <CardTitle className="text-base font-semibold">
                  AI Processing Summary
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Your issues are being handled with care
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6 md:grid-cols-4">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-primary">98.2%</p>
                    <p className="text-sm text-muted-foreground">
                      Routing Accuracy
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-emerald-600">142ms</p>
                    <p className="text-sm text-muted-foreground">
                      Avg. Processing Time
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-amber-600">24</p>
                    <p className="text-sm text-muted-foreground">
                      Tickets Today
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold">3</p>
                    <p className="text-sm text-muted-foreground">
                      Active Channels
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Help Contact Card */}
            <HelpContactCard />
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
