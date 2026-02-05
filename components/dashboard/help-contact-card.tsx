import { Phone, Mail, MessageCircle, Clock, HeartHandshake } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function HelpContactCard() {
  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card via-card to-primary/5 shadow-sm hover:shadow-md transition-shadow card-hover overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <CardHeader className="pb-3 relative">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-indigo-500/20 flex items-center justify-center">
            <HeartHandshake className="h-4 w-4 text-primary" />
          </div>
          <span className="text-lg">Need Help?</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          We&apos;re always here to support you - reach out anytime
        </p>
      </CardHeader>
      <CardContent className="space-y-3 relative">
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/10 to-indigo-500/10 flex items-center justify-center">
            <Phone className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">IT Helpline</p>
            <p className="text-muted-foreground">+91 98765 43210</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/10 to-indigo-500/10 flex items-center justify-center">
            <Mail className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">Email Support</p>
            <p className="text-muted-foreground">support@company.com</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/10 to-indigo-500/10 flex items-center justify-center">
            <MessageCircle className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">Live Chat</p>
            <p className="text-muted-foreground">AI Chatbot (bottom-left)</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary/10 to-indigo-500/10 flex items-center justify-center">
            <Clock className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">Office Hours</p>
            <p className="text-muted-foreground">9 AM - 6 PM (Mon-Fri)</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
