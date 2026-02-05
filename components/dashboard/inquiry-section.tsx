"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Ticket, HelpCircle } from "lucide-react"

interface InquirySectionProps {
  onAskAI?: () => void
  onRaiseTicket?: () => void
}

export function InquirySection({ onAskAI, onRaiseTicket }: InquirySectionProps) {
  const handleAskAI = () => {
    if (onAskAI) {
      onAskAI()
    } else {
      // Scroll to AI section or focus input
      const aiSection = document.querySelector('[data-ai-section]')
      if (aiSection) {
        aiSection.scrollIntoView({ behavior: 'smooth' })
        const input = aiSection.querySelector('input')
        if (input) {
          setTimeout(() => input.focus(), 500)
        }
      }
    }
  }

  const handleRaiseTicket = () => {
    if (onRaiseTicket) {
      onRaiseTicket()
    } else {
      // Open chatbot widget
      const chatButton = document.querySelector('[data-chatbot-toggle]') as HTMLButtonElement
      if (chatButton) {
        chatButton.click()
      }
    }
  }

  return (
    <Card className="border-border/50 bg-gradient-to-r from-muted/30 to-muted/10">
      <CardContent className="pt-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 shrink-0">
              <HelpCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-sm">Need something else?</p>
              <p className="text-xs text-muted-foreground">
                Is this urgent or do you just need information?
              </p>
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              size="sm"
              onClick={handleAskAI}
              className="flex-1 sm:flex-none bg-transparent"
            >
              <Bot className="h-4 w-4 mr-1.5" />
              Ask AI
            </Button>
            <Button
              size="sm"
              onClick={handleRaiseTicket}
              className="flex-1 sm:flex-none bg-gradient-to-r from-primary to-indigo-500 hover:from-primary/90 hover:to-indigo-500/90"
            >
              <Ticket className="h-4 w-4 mr-1.5" />
              Raise Ticket
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
