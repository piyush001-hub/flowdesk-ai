import { cn } from "@/lib/utils"
import { Mail, MessageCircle, Bot } from "lucide-react"
import type { TicketSource } from "@/lib/mock-data"

interface SourceBadgeProps {
  source: TicketSource
  className?: string
  showLabel?: boolean
}

const sourceConfig: Record<
  TicketSource,
  { icon: typeof Mail; label: string; className: string }
> = {
  Email: {
    icon: Mail,
    label: "Email",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  WhatsApp: {
    icon: MessageCircle,
    label: "WhatsApp",
    className: "bg-green-50 text-green-700 border-green-200",
  },
  Chatbot: {
    icon: Bot,
    label: "Chatbot",
    className: "bg-purple-50 text-purple-700 border-purple-200",
  },
}

export function SourceBadge({
  source,
  className,
  showLabel = true,
}: SourceBadgeProps) {
  const config = sourceConfig[source]
  const Icon = config.icon

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {showLabel && config.label}
    </span>
  )
}
