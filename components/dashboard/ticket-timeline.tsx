import { cn } from "@/lib/utils"
import {
  MessageSquare,
  Brain,
  Tags,
  AlertTriangle,
  GitBranch,
  CheckCircle,
} from "lucide-react"
import type { TimelineEvent } from "@/lib/mock-data"
import { formatDate } from "@/lib/mock-data"

interface TicketTimelineProps {
  events: TimelineEvent[]
}

const actionConfig: Record<
  string,
  { icon: typeof MessageSquare; className: string }
> = {
  "NLP Processing": {
    icon: MessageSquare,
    className: "bg-blue-100 text-blue-600",
  },
  "Intent Extraction": {
    icon: Brain,
    className: "bg-purple-100 text-purple-600",
  },
  "Entity Recognition": {
    icon: Tags,
    className: "bg-indigo-100 text-indigo-600",
  },
  "Priority Assignment": {
    icon: AlertTriangle,
    className: "bg-amber-100 text-amber-600",
  },
  Routing: {
    icon: GitBranch,
    className: "bg-teal-100 text-teal-600",
  },
  "Ticket Created": {
    icon: CheckCircle,
    className: "bg-emerald-100 text-emerald-600",
  },
}

export function TicketTimeline({ events }: TicketTimelineProps) {
  return (
    <div className="space-y-4">
      {events.map((event, index) => {
        const config = actionConfig[event.action] || {
          icon: MessageSquare,
          className: "bg-muted text-muted-foreground",
        }
        const Icon = config.icon
        const isLast = index === events.length - 1

        return (
          <div key={event.id} className="relative flex gap-4">
            {/* Timeline line */}
            {!isLast && (
              <div className="absolute left-4 top-10 h-full w-px -translate-x-1/2 bg-border" />
            )}

            {/* Icon */}
            <div
              className={cn(
                "relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                config.className
              )}
            >
              <Icon className="h-4 w-4" />
            </div>

            {/* Content */}
            <div className="flex-1 pb-4">
              <p className="text-sm font-medium">{event.action}</p>
              <p className="text-sm text-muted-foreground">
                {event.description}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {formatDate(event.timestamp)}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
