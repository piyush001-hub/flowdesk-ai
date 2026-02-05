"use client"

import { cn } from "@/lib/utils"
import { Sparkles, Brain, Zap } from "lucide-react"

interface AIActivityIndicatorProps {
  status?: "processing" | "active" | "idle"
  label?: string
  size?: "sm" | "md" | "lg"
  className?: string
}

export function AIActivityIndicator({
  status = "active",
  label,
  size = "md",
  className,
}: AIActivityIndicatorProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  }

  const iconSizes = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  }

  const statusConfig = {
    processing: {
      icon: Brain,
      bgClass: "bg-gradient-to-br from-primary/20 to-indigo-500/20",
      iconClass: "text-primary",
      glowClass: "animate-ai-glow",
      pulseClass: "animate-pulse",
    },
    active: {
      icon: Sparkles,
      bgClass: "bg-gradient-to-br from-primary/15 to-indigo-500/15",
      iconClass: "text-primary",
      glowClass: "",
      pulseClass: "animate-ai-pulse",
    },
    idle: {
      icon: Zap,
      bgClass: "bg-muted",
      iconClass: "text-muted-foreground",
      glowClass: "",
      pulseClass: "",
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "flex items-center justify-center rounded-full",
          sizeClasses[size],
          config.bgClass,
          config.glowClass,
          config.pulseClass
        )}
      >
        <Icon className={cn(iconSizes[size], config.iconClass)} />
      </div>
      {label && (
        <span
          className={cn(
            "text-sm font-medium",
            status === "idle" ? "text-muted-foreground" : "text-foreground"
          )}
        >
          {label}
        </span>
      )}
    </div>
  )
}
