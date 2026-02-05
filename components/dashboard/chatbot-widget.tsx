"use client"

import React from "react"
import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Loader2, CheckCircle2, Phone, Mail, MapPin, User, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { generateTicketNumber } from "@/lib/ticket-utils"

// IT Staff directory for random assignment
const itStaffDirectory = [
  { name: "Amit Verma", phone: "+91 98765 43210", email: "amit.verma@company.com", department: "IT Network Team", location: "IT Block - 2nd Floor" },
  { name: "Priya Sharma", phone: "+91 98765 43211", email: "priya.sharma@company.com", department: "IT Support Team", location: "IT Block - 1st Floor" },
  { name: "Rajesh Kumar", phone: "+91 98765 43212", email: "rajesh.kumar@company.com", department: "Hardware Support", location: "IT Block - Ground Floor" },
  { name: "Sneha Patel", phone: "+91 98765 43213", email: "sneha.patel@company.com", department: "Software Support", location: "IT Block - 3rd Floor" },
  { name: "Vikram Singh", phone: "+91 98765 43214", email: "vikram.singh@company.com", department: "Security Team", location: "IT Block - 2nd Floor" },
]

// Issue categories
const issueCategories = [
  { id: "network", label: "Network Problems", department: "IT Network Team" },
  { id: "internet", label: "Slow Internet Speed", department: "IT Network Team" },
  { id: "wifi", label: "Wi-Fi Not Connecting", department: "IT Network Team" },
  { id: "access", label: "System Access Issues", department: "IT Support Team" },
  { id: "software", label: "Software Crashes", department: "Software Support" },
  { id: "hardware", label: "Device Hardware Issues", department: "Hardware Support" },
  { id: "other", label: "Other IT Issue", department: "IT Support Team" },
]

type ConversationStep = "greeting" | "name" | "location" | "category" | "description" | "validating" | "confirmed" | "rejected"

interface Message {
  sender: "bot" | "user"
  text: string
  isTicketCard?: boolean
  ticketData?: TicketData
}

interface TicketData {
  ticketNo: string
  userName: string
  userLocation: string
  issueType: string
  description: string
  assignedStaff: typeof itStaffDirectory[0]
  status: string
}

export function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [currentStep, setCurrentStep] = useState<ConversationStep>("greeting")
  const [stepNumber, setStepNumber] = useState(0)
  
  // Collected data
  const [userName, setUserName] = useState("")
  const [userLocation, setUserLocation] = useState("")
  const [issueCategory, setIssueCategory] = useState("")
  const [issueDescription, setIssueDescription] = useState("")
  
  const [chat, setChat] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi! I'll help you raise an IT support request. Let's get started!",
    },
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chat])

  // Start conversation when opened
  useEffect(() => {
    if (open && currentStep === "greeting") {
      setTimeout(() => {
        setChat((prev) => [
          ...prev,
          { sender: "bot", text: "Step 1 of 4 - Your Details" },
          { sender: "bot", text: "What is your full name?" },
        ])
        setCurrentStep("name")
        setStepNumber(1)
      }, 500)
    }
  }, [open, currentStep])

  // Check if issue is IT-related
  const isITRelated = (category: string, description: string): boolean => {
    const validCategories = issueCategories.map(c => c.id)
    if (validCategories.includes(category)) return true
    
    const itKeywords = [
      "computer", "laptop", "password", "login", "wifi", "network", "printer",
      "software", "install", "error", "crash", "slow", "frozen", "email",
      "outlook", "vpn", "access", "account", "system", "update", "monitor",
      "keyboard", "mouse", "screen", "internet", "connection", "file", "folder",
      "drive", "storage", "backup", "security", "virus", "malware", "reset"
    ]
    const lowerDesc = description.toLowerCase()
    return itKeywords.some(keyword => lowerDesc.includes(keyword))
  }

  // Get random IT staff member based on department
  const assignStaff = (category: string): typeof itStaffDirectory[0] => {
    const cat = issueCategories.find(c => c.id === category)
    const dept = cat?.department || "IT Support Team"
    const deptStaff = itStaffDirectory.filter(s => s.department === dept)
    if (deptStaff.length > 0) {
      return deptStaff[Math.floor(Math.random() * deptStaff.length)]
    }
    return itStaffDirectory[Math.floor(Math.random() * itStaffDirectory.length)]
  }

  const addBotMessage = (text: string, delay: number = 800) => {
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setChat((prev) => [...prev, { sender: "bot", text }])
    }, delay)
  }

  const processUserInput = (input: string) => {
    setChat((prev) => [...prev, { sender: "user", text: input }])
    setMessage("")

    switch (currentStep) {
      case "name":
        setUserName(input)
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setChat((prev) => [
            ...prev,
            { sender: "bot", text: "Got it! Thanks for sharing." },
            { sender: "bot", text: "Step 2 of 4 - Location" },
            { sender: "bot", text: "Where are you located? (Office / Floor / City)" },
          ])
          setCurrentStep("location")
          setStepNumber(2)
        }, 800)
        break

      case "location":
        setUserLocation(input)
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setChat((prev) => [
            ...prev,
            { sender: "bot", text: "Perfect!" },
            { sender: "bot", text: "Step 3 of 4 - Issue Type" },
            { sender: "bot", text: "What type of issue are you facing?\n\n1. Network Problems\n2. Slow Internet Speed\n3. Wi-Fi Not Connecting\n4. System Access Issues\n5. Software Crashes\n6. Device Hardware Issues\n7. Other IT Issue\n\nJust type the number or describe your issue." },
          ])
          setCurrentStep("category")
          setStepNumber(3)
        }, 800)
        break

      case "category":
        // Parse category from input
        let selectedCategory = "other"
        const num = parseInt(input)
        if (num >= 1 && num <= 7) {
          selectedCategory = issueCategories[num - 1].id
        } else {
          // Try to match keywords
          const lowerInput = input.toLowerCase()
          if (lowerInput.includes("network")) selectedCategory = "network"
          else if (lowerInput.includes("internet") || lowerInput.includes("slow")) selectedCategory = "internet"
          else if (lowerInput.includes("wifi") || lowerInput.includes("wi-fi")) selectedCategory = "wifi"
          else if (lowerInput.includes("access") || lowerInput.includes("login") || lowerInput.includes("password")) selectedCategory = "access"
          else if (lowerInput.includes("software") || lowerInput.includes("crash") || lowerInput.includes("app")) selectedCategory = "software"
          else if (lowerInput.includes("hardware") || lowerInput.includes("laptop") || lowerInput.includes("keyboard") || lowerInput.includes("mouse")) selectedCategory = "hardware"
        }
        setIssueCategory(selectedCategory)
        
        const categoryLabel = issueCategories.find(c => c.id === selectedCategory)?.label || "Other IT Issue"
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setChat((prev) => [
            ...prev,
            { sender: "bot", text: `Got it - ${categoryLabel}. Almost done!` },
            { sender: "bot", text: "Step 4 of 4 - Problem Description" },
            { sender: "bot", text: "Please describe your problem in simple words. What exactly is happening?" },
          ])
          setCurrentStep("description")
          setStepNumber(4)
        }, 800)
        break

      case "description":
        setIssueDescription(input)
        setIsTyping(true)
        setCurrentStep("validating")
        
        // Validate and create ticket
        setTimeout(() => {
          const isValid = isITRelated(issueCategory, input)
          
          if (!isValid) {
            setIsTyping(false)
            setChat((prev) => [
              ...prev,
              { sender: "bot", text: "This issue doesn't appear to be IT-related. For HR questions, please contact hr@company.com. For facilities, try facilities@company.com.\n\nIf this actually is an IT issue, please describe the technical problem you're experiencing." },
            ])
            setCurrentStep("rejected")
          } else {
            // Create ticket
            const ticketNo = generateTicketNumber()
            const assignedStaff = assignStaff(issueCategory)
            const categoryLabel = issueCategories.find(c => c.id === issueCategory)?.label || "Other IT Issue"
            
            const ticketData: TicketData = {
              ticketNo,
              userName,
              userLocation,
              issueType: categoryLabel,
              description: input,
              assignedStaff,
              status: "In Progress"
            }
            
            setIsTyping(false)
            setChat((prev) => [
              ...prev,
              { sender: "bot", text: "Thanks! Your issue has been registered and our IT team is on it!" },
              { sender: "bot", text: "", isTicketCard: true, ticketData },
              { sender: "bot", text: `Your ticket has been assigned to ${assignedStaff.name} from the ${assignedStaff.department}. They will contact you shortly.\n\nYou don't need to follow up. Our team will keep you updated.` },
            ])
            setCurrentStep("confirmed")
          }
        }, 1500)
        break

      case "rejected":
        // Allow user to try again with more details
        setIssueDescription(input)
        setIsTyping(true)
        
        setTimeout(() => {
          const isValid = isITRelated(issueCategory, input)
          
          if (!isValid) {
            setIsTyping(false)
            setChat((prev) => [
              ...prev,
              { sender: "bot", text: "I'm still not able to identify this as an IT issue. Please contact the relevant department or try describing a specific technical problem." },
            ])
          } else {
            // Create ticket
            const ticketNo = generateTicketNumber()
            const assignedStaff = assignStaff(issueCategory)
            const categoryLabel = issueCategories.find(c => c.id === issueCategory)?.label || "Other IT Issue"
            
            const ticketData: TicketData = {
              ticketNo,
              userName,
              userLocation,
              issueType: categoryLabel,
              description: input,
              assignedStaff,
              status: "In Progress"
            }
            
            setIsTyping(false)
            setChat((prev) => [
              ...prev,
              { sender: "bot", text: "Thanks! Your issue has been registered and our IT team is on it!" },
              { sender: "bot", text: "", isTicketCard: true, ticketData },
              { sender: "bot", text: `Your ticket has been assigned to ${assignedStaff.name} from the ${assignedStaff.department}. They will contact you shortly.\n\nYou don't need to follow up. Our team will keep you updated.` },
            ])
            setCurrentStep("confirmed")
          }
        }, 1500)
        break

      case "confirmed":
        // Handle follow-up questions
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setChat((prev) => [
            ...prev,
            { sender: "bot", text: "Is there anything else I can help you with? If you have another IT issue, just let me know and I'll create a new ticket for you." },
          ])
        }, 800)
        break

      default:
        break
    }
  }

  const sendMessage = async () => {
    if (!message.trim()) return
    processUserInput(message.trim())
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const resetConversation = () => {
    setChat([{ sender: "bot", text: "Hi! I'll help you raise an IT support request. Let's get started!" }])
    setCurrentStep("greeting")
    setStepNumber(0)
    setUserName("")
    setUserLocation("")
    setIssueCategory("")
    setIssueDescription("")
  }

  // Ticket confirmation card component
  const TicketCard = ({ data }: { data: TicketData }) => (
    <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200 rounded-xl p-4 space-y-3">
      {/* Header with check */}
      <div className="flex items-center gap-2 text-emerald-700">
        <CheckCircle2 className="h-5 w-5" />
        <span className="font-semibold">Ticket Created Successfully</span>
      </div>
      
      {/* Ticket number */}
      <div className="bg-white rounded-lg p-2 text-center">
        <p className="text-xs text-muted-foreground">Ticket Number</p>
        <p className="font-mono font-bold text-primary">{data.ticketNo}</p>
      </div>
      
      {/* User info */}
      <div className="space-y-1.5 text-sm">
        <div className="flex items-center gap-2">
          <User className="h-3.5 w-3.5 text-muted-foreground" />
          <span>{data.userName}</span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
          <span>{data.userLocation}</span>
        </div>
      </div>
      
      {/* Issue details */}
      <div className="bg-white/60 rounded-lg p-2 space-y-1">
        <p className="text-xs font-medium text-muted-foreground">Issue: {data.issueType}</p>
        <p className="text-xs text-foreground">{data.description}</p>
      </div>
      
      {/* Assigned staff */}
      <div className="border-t border-emerald-200 pt-3 space-y-1.5">
        <p className="text-xs font-semibold text-emerald-800">Assigned IT Staff:</p>
        <div className="space-y-1 text-xs">
          <p className="font-medium">{data.assignedStaff.name}</p>
          <p className="text-muted-foreground">{data.assignedStaff.department}</p>
          <div className="flex items-center gap-1.5">
            <Phone className="h-3 w-3" />
            <span>{data.assignedStaff.phone}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Mail className="h-3 w-3" />
            <span>{data.assignedStaff.email}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Building2 className="h-3 w-3" />
            <span>{data.assignedStaff.location}</span>
          </div>
        </div>
      </div>
      
      {/* Status */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Status:</span>
        <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">{data.status}</span>
      </div>
    </div>
  )

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Chat Window */}
      <div
        className={cn(
          "absolute bottom-20 left-0 w-96 bg-card rounded-2xl shadow-2xl border border-border overflow-hidden transition-all duration-300 ease-out",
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
            <span className="font-medium text-primary-foreground">IT Support Assistant</span>
          </div>
          <div className="flex items-center gap-1">
            {currentStep === "confirmed" && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-primary-foreground hover:bg-primary-foreground/20"
                onClick={resetConversation}
              >
                New Ticket
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => setOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Progress indicator */}
        {stepNumber > 0 && stepNumber < 5 && currentStep !== "confirmed" && currentStep !== "rejected" && (
          <div className="px-4 py-2 bg-muted/50 border-b border-border">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Step {stepNumber} of 4</span>
              <span>{Math.round((stepNumber / 4) * 100)}% complete</span>
            </div>
            <div className="mt-1.5 h-1.5 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${(stepNumber / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4 space-y-3 bg-muted/30">
          {chat.map((c, i) => (
            <div key={i}>
              {c.isTicketCard && c.ticketData ? (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <TicketCard data={c.ticketData} />
                </div>
              ) : (
                <div
                  className={cn(
                    "max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-300 whitespace-pre-line",
                    c.sender === "user"
                      ? "bg-primary text-primary-foreground ml-auto rounded-br-md"
                      : "bg-card text-card-foreground border border-border rounded-bl-md"
                  )}
                >
                  {c.text}
                </div>
              )}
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
              placeholder={
                currentStep === "name" ? "Enter your full name..." :
                currentStep === "location" ? "Enter your location..." :
                currentStep === "category" ? "Type a number or describe..." :
                currentStep === "description" ? "Describe your problem..." :
                "Type a message..."
              }
              className="flex-1 text-sm rounded-xl"
              disabled={isTyping || currentStep === "validating"}
            />
            <Button
              onClick={sendMessage}
              disabled={!message.trim() || isTyping || currentStep === "validating"}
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
