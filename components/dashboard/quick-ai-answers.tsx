"use client"

import React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Bot, Send, Sparkles, Loader2 } from "lucide-react"

// Simple AI responses for common IT questions
const aiResponses: Record<string, string> = {
  "slow": "Internet speed issues usually happen due to network congestion or weak Wi-Fi signal. Try moving closer to your router, or connect via ethernet cable. If the issue persists, you can raise a ticket and our IT team will investigate.",
  "internet": "If your internet isn't working, first try restarting your router. Check if other devices can connect. If only your device has issues, try forgetting and reconnecting to the network. Still stuck? Raise a ticket!",
  "password": "For password resets, you can use the self-service portal at password.company.com. If your account is locked, our IT team can help within 15 minutes of receiving your ticket.",
  "vpn": "VPN connection issues are common after updates. Try disconnecting and reconnecting, or restart your device. Make sure you're using the latest VPN client version. Need more help? Raise a ticket.",
  "printer": "Printer not working? Check if it's powered on and connected to the network. Try restarting the printer and your computer. For paper jams, gently remove stuck paper. If issues persist, create a ticket.",
  "software": "For software installation requests, please raise a ticket with the software name and business justification. Our team typically processes these within 24-48 hours.",
  "email": "Email issues? First, check your internet connection. Try accessing email via the web client. If outlook is frozen, restart the application. Sync issues usually resolve within a few minutes.",
  "laptop": "Laptop running slow? Close unnecessary applications and browser tabs. Restart your device. If it's still slow, it might need maintenance - raise a ticket and we'll help optimize it.",
  "wifi": "Can't connect to Wi-Fi? Make sure Wi-Fi is enabled on your device. Try forgetting the network and reconnecting. If you're in a new area, you might need to register your device first.",
  "default": "I understand you have an IT concern. For specific issues, I recommend raising a support ticket so our team can provide personalized assistance. They typically respond within 1-2 hours during business hours."
}

function getAIResponse(question: string): string {
  const lowerQuestion = question.toLowerCase()
  
  for (const [keyword, response] of Object.entries(aiResponses)) {
    if (keyword !== "default" && lowerQuestion.includes(keyword)) {
      return response
    }
  }
  
  return aiResponses.default
}

export function QuickAIAnswers() {
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleAsk = async () => {
    if (!question.trim()) return
    
    setIsLoading(true)
    setAnswer("")
    
    // Simulate AI processing delay
    await new Promise((resolve) => setTimeout(resolve, 800))
    
    const response = getAIResponse(question)
    setAnswer(response)
    setIsLoading(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleAsk()
    }
  }

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <CardHeader className="pb-3 relative">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-indigo-500/20 animate-ai-pulse">
            <Bot className="h-4 w-4 text-primary" />
          </div>
          Quick Answers from AI
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Before raising a ticket, you can quickly ask our AI
        </p>
      </CardHeader>
      <CardContent className="space-y-4 relative">
        {/* Input */}
        <div className="flex gap-2">
          <Input
            placeholder="Ask a quick IT question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1"
          />
          <Button 
            onClick={handleAsk} 
            disabled={isLoading || !question.trim()}
            className="bg-gradient-to-r from-primary to-indigo-500 hover:from-primary/90 hover:to-indigo-500/90"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </div>

        {/* Answer */}
        {(answer || isLoading) && (
          <div className="rounded-lg bg-muted/50 p-4 border border-border/50">
            {isLoading ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Sparkles className="h-4 w-4 animate-pulse text-primary" />
                <span>AI is thinking...</span>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <p className="text-sm leading-relaxed">{answer}</p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quick suggestions */}
        {!answer && !isLoading && (
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-muted-foreground">Try asking:</span>
            {["Why is my internet slow?", "How to reset password?", "VPN not connecting"].map((suggestion) => (
              <button
                type="button"
                key={suggestion}
                onClick={() => setQuestion(suggestion)}
                className="text-xs px-2 py-1 rounded-full bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
