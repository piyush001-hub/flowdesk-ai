"use client"

import { notFound, useParams } from "next/navigation"
import Link from "next/link"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { AuthGuard } from "@/components/auth-guard"
import { PriorityBadge } from "@/components/dashboard/priority-badge"
import { StatusBadge } from "@/components/dashboard/status-badge"
import { SourceBadge } from "@/components/dashboard/source-badge"
import { TicketTimeline } from "@/components/dashboard/ticket-timeline"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Building2, Clock, MessageSquare, Sparkles } from "lucide-react"
import { getTicketById, formatDate } from "@/lib/mock-data"

export default function TicketDetailPage() {
  const params = useParams()
  const id = params.id as string
  const ticket = getTicketById(id)

  if (!ticket) {
    notFound()
  }

  return (
    <AuthGuard>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Back Button & Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link href="/tickets">
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              </Button>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl font-bold tracking-tight">
                    {ticket.id}
                  </h1>
                  <PriorityBadge priority={ticket.priority} />
                  <StatusBadge status={ticket.status} />
                </div>
                <p className="text-muted-foreground">Your issue is being handled with care</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <SourceBadge source={ticket.source} />
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left Column - Main Info */}
            <div className="space-y-6 lg:col-span-2">
              {/* Raw Message */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-base font-semibold">
                    <MessageSquare className="h-4 w-4" />
                    Original Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg bg-muted/50 p-4">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {ticket.rawMessage}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* AI Extracted Data */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">
                    AI Extracted Intent & Entities
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      Primary Intent
                    </p>
                    <p className="mt-1 font-medium">{ticket.intent}</p>
                  </div>
                  <div>
                    <p className="mb-2 text-sm font-medium text-muted-foreground">
                      Extracted Entities
                    </p>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {Object.entries(ticket.entities).map(([key, value]) => (
                        <div
                          key={key}
                          className="rounded-lg border bg-card p-3"
                        >
                          <p className="text-xs font-medium text-muted-foreground capitalize">
                            {key.replace(/_/g, " ")}
                          </p>
                          <p className="mt-0.5 text-sm font-medium">{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Priority Explanation */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">
                    Why This Priority?
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Our AI explained its decision in simple terms
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100">
                      <span className="text-sm font-bold text-amber-700">!</span>
                    </div>
                    <p className="text-sm leading-relaxed text-amber-900">
                      {ticket.priorityExplanation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Ticket Info */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">
                    Ticket Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Department</p>
                      <p className="text-sm font-medium">{ticket.department}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Created</p>
                      <p className="text-sm font-medium">
                        {formatDate(ticket.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Last Updated</p>
                      <p className="text-sm font-medium">
                        {formatDate(ticket.updatedAt)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Processing Timeline */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base font-semibold">
                    Processing Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <TicketTimeline events={ticket.timeline} />
                </CardContent>
              </Card>

              {/* Reassurance Card */}
              <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-indigo-500/5 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
                <CardContent className="pt-4 relative">
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 animate-ai-pulse">
                      <Sparkles className="h-4 w-4 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-sm text-foreground">
                        You can relax - we&apos;ve got this
                      </p>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        No need to follow up or check back. Our AI is monitoring your ticket around the clock, and you&apos;ll receive email updates at every step. Your issue is in good hands.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </AuthGuard>
  )
}
