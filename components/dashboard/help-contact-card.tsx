import { Phone, Mail, MessageCircle, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function HelpContactCard() {
  return (
    <Card className="border-border/50 shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <span className="text-lg">Need Help?</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          We&apos;re here to support you
        </p>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Phone className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">IT Helpline</p>
            <p className="text-muted-foreground">+91 98765 43210</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <Mail className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">Email Support</p>
            <p className="text-muted-foreground">support@company.com</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
            <MessageCircle className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">Live Chat</p>
            <p className="text-muted-foreground">AI Chatbot (bottom-left)</p>
          </div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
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
