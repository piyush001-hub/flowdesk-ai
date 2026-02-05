"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Brain,
  GitBranch,
  CheckCircle,
  Tags,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Clock,
} from "lucide-react"
import Link from "next/link"
import type { AILogEntry } from "@/lib/mock-data"
import { formatDate } from "@/lib/mock-data"

interface AILogEntryCardProps {
  log: AILogEntry
}

const actionTypeConfig: Record<
  string,
  { icon: typeof Brain; className: string; label: string }
> = {
  "Intent Extraction": {
    icon: Brain,
    className: "bg-purple-100 text-purple-600",
    label: "Intent Extraction",
  },
  Routing: {
    icon: GitBranch,
    className: "bg-teal-100 text-teal-600",
    label: "Routing",
  },
  "Ticket Created": {
    icon: CheckCircle,
    className: "bg-emerald-100 text-emerald-600",
    label: "Ticket Created",
  },
  "Entity Recognition": {
    icon: Tags,
    className: "bg-indigo-100 text-indigo-600",
    label: "Entity Recognition",
  },
  "Priority Assignment": {
    icon: AlertTriangle,
    className: "bg-amber-100 text-amber-600",
    label: "Priority Assignment",
  },
}

export function AILogEntryCard({ log }: AILogEntryCardProps) {
  const [expanded, setExpanded] = useState(false)
  const config = actionTypeConfig[log.actionType] || {
    icon: Brain,
    className: "bg-muted text-muted-foreground",
    label: log.actionType,
  }
  const Icon = config.icon

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            {/* Icon */}
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                config.className
              )}
            >
              <Icon className="h-5 w-5" />
            </div>

            {/* Main Content */}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">{config.label}</span>
                {log.ticketId && (
                  <Link
                    href={`/tickets/${log.ticketId}`}
                    className="text-sm text-primary hover:underline"
                  >
                    {log.ticketId}
                  </Link>
                )}
              </div>
              <p className="text-sm text-muted-foreground line-clamp-1">
                {log.input}
              </p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatDate(log.timestamp)}
                </span>
                <span className="rounded bg-muted px-1.5 py-0.5">
                  {log.processingTime}ms
                </span>
              </div>
            </div>
          </div>

          {/* Expand Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="shrink-0"
          >
            {expanded ? (
              <>
                <ChevronUp className="mr-1 h-4 w-4" />
                Hide JSON
              </>
            ) : (
              <>
                <ChevronDown className="mr-1 h-4 w-4" />
                Show JSON
              </>
            )}
          </Button>
        </div>

        {/* Expanded JSON View */}
        {expanded && (
          <div className="mt-4 rounded-lg bg-slate-900 p-4 overflow-x-auto">
            <pre className="text-xs text-slate-100">
              <code>{JSON.stringify(log.output, null, 2)}</code>
            </pre>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
