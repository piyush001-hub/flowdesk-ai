import { cn } from "@/lib/utils"
import type { TicketPriority } from "@/lib/mock-data"

interface PriorityBadgeProps {
  priority: TicketPriority
  className?: string
}

const priorityStyles: Record<TicketPriority, string> = {
  High: "bg-red-50 text-red-700 border-red-200",
  Medium: "bg-amber-50 text-amber-700 border-amber-200",
  Low: "bg-emerald-50 text-emerald-700 border-emerald-200",
}

export function PriorityBadge({ priority, className }: PriorityBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        priorityStyles[priority],
        className
      )}
    >
      {priority}
    </span>
  )
}
