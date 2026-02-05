"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  PlusCircle,
  CheckCircle,
  AlertTriangle,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import type { ActivityItem } from "@/lib/mock-data"
import { formatRelativeTime } from "@/lib/mock-data"

interface ActivityFeedProps {
  activities: ActivityItem[]
}

const activityConfig = {
  ticket_created: {
    icon: PlusCircle,
    className: "bg-blue-50 text-blue-600",
  },
  ticket_resolved: {
    icon: CheckCircle,
    className: "bg-emerald-50 text-emerald-600",
  },
  priority_escalated: {
    icon: AlertTriangle,
    className: "bg-amber-50 text-amber-600",
  },
  ai_processing: {
    icon: Sparkles,
    className: "bg-purple-50 text-purple-600",
  },
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.length === 0 ? (
          <div className="py-8 text-center text-sm text-muted-foreground">
            No recent activity
          </div>
        ) : (
          activities.map((activity) => {
            const config = activityConfig[activity.type]
            const Icon = config.icon

            return (
              <div key={activity.id} className="flex gap-3">
                <div
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
                    config.className
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-1">
                  {activity.ticketId ? (
                    <Link
                      href={`/tickets/${activity.ticketId}`}
                      className="text-sm leading-tight hover:text-primary"
                    >
                      {activity.message}
                    </Link>
                  ) : (
                    <p className="text-sm leading-tight">{activity.message}</p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {formatRelativeTime(activity.timestamp)}
                  </p>
                </div>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
