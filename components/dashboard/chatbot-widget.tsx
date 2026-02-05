"use client"

import React from "react"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Message {
  sender: "bot" | "user"
  text: string
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [chat, setChat] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi! I'm here to help with any IT issues you're facing. Just describe your problem and I'll create a support ticket for you.",
    },
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chat])

  // Simple check if message seems IT-related
  const isITRelated = (text: string): boolean => {
    const itKeywords = [
      "computer", "laptop", "password", "login", "wifi", "network", "printer",
      "software", "install", "error", "crash", "slow", "frozen", "email",
      "outlook", "vpn", "access", "account", "system", "update", "monitor",
      "keyboard", "mouse", "screen", "internet", "connection", "file", "folder",
      "drive", "storage", "backup", "security", "virus", "malware", "reset"
    ]
    const lowerText = text.toLowerCase()
    return itKeywords.some(keyword => lowerText.includes(keyword))
  }

  const sendMessage = async () => {
    if (!message.trim()) return

    const userMessage = message.trim()
    setChat((prev) => [...prev, { sender: "user", text: userMessage }])
    setMessage("")
    setIsTyping(true)

    // Check if IT-related
    const isIT = isITRelated(userMessage)

    setTimeout(() => {
      setIsTyping(false)
      if (isIT) {
        setChat((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "Got it! I've created a support ticket for you. Our IT team is already on it - you'll receive email updates as we make progress. You don't need to follow up; we've got you covered. Is there anything else I can help with?",
          },
        ])
      } else {
        setChat((prev) => [
          ...prev,
          {
            sender: "bot",
            text: "Thanks for reaching out! This doesn't seem to be an IT-related issue, but I want to make sure you get the help you need. For HR questions, please contact hr@company.com. For facilities, try facilities@company.com. If this actually is an IT issue, could you describe the technical problem you're experiencing?",
          },
        ])
      }
    }, 1200)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Chat Window */}
      <div
        className={cn(
          "absolute bottom-20 left-0 w-80 bg-card rounded-2xl shadow-2xl border border-border overflow-hidden transition-all duration-300 ease-out",
          open ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-indigo-500 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-emerald-400 animate-ping opacity-75" />
            </div>
            <span className="font-medium text-primary-foreground">AI Support Assistant</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
            onClick={() => setOpen(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Messages */}
        <div className="h-72 overflow-y-auto p-4 space-y-3 bg-muted/30">
          {chat.map((c, i) => (
            <div
              key={i}
              className={cn(
                "max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-300",
                c.sender === "user"
                  ? "bg-primary text-primary-foreground ml-auto rounded-br-md"
                  : "bg-card text-card-foreground border border-border rounded-bl-md"
              )}
            >
              {c.text}
            </div>
          ))}
          {isTyping && (
            <div className="bg-card text-card-foreground border border-border p-3 rounded-2xl rounded-bl-md max-w-[85%] animate-in fade-in">
              <div className="flex gap-1.5">
                <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:-0.3s]" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:-0.15s]" />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/50 animate-bounce" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-border bg-card">
          <div className="flex gap-2">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Describe your problem..."
              className="flex-1 text-sm rounded-xl"
              disabled={isTyping}
            />
            <Button
              onClick={sendMessage}
              disabled={!message.trim() || isTyping}
              size="icon"
              className="rounded-xl shrink-0"
            >
              {isTyping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={cn(
          "h-14 w-14 rounded-full shadow-lg transition-all duration-300 hover:scale-105 flex items-center justify-center",
          "bg-gradient-to-br from-primary to-indigo-500 text-primary-foreground",
          open && "rotate-0",
          !open && "animate-ai-glow"
        )}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  )
}
