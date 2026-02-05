"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Sparkles,
  LogOut,
  Search,
  Ticket,
  TicketCheck,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Eye,
  User,
  Mail,
  Building2,
  Loader2,
} from "lucide-react"
import { mockTickets, type Ticket as TicketType } from "@/lib/mock-data"

// Admin stats
const adminStats = {
  totalTickets: mockTickets.length,
  openTickets: mockTickets.filter(t => t.status === "Open").length,
  inProgressTickets: mockTickets.filter(t => t.status === "In Progress").length,
  resolvedTickets: mockTickets.filter(t => t.status === "Resolved" || t.status === "Closed").length,
}

export default function AdminDashboard() {
  const router = useRouter()
  const { user, isAuthenticated, signOut, isLoading: authLoading } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [selectedTicket, setSelectedTicket] = useState<TicketType | null>(null)
  const [isResolving, setIsResolving] = useState(false)
  const [solution, setSolution] = useState("")
  const [resolveDialogOpen, setResolveDialogOpen] = useState(false)

  // Redirect if not authenticated or not admin
  if (!authLoading && (!isAuthenticated || user?.role !== "admin")) {
    router.push("/admin/login")
    return null
  }

  if (authLoading) {
    return (
      <div className="min-h-screen animated-gradient-bg flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  // Filter tickets
  const filteredTickets = mockTickets.filter(ticket => {
    const matchesSearch = 
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.ticketNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.intent.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.rawMessage.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || ticket.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const handleResolve = async () => {
    if (!selectedTicket || !solution.trim()) return
    
    setIsResolving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // In production, this would update the database and send notification
    console.log(`Resolved ticket ${selectedTicket.id} with solution: ${solution}`)
    
    setIsResolving(false)
    setResolveDialogOpen(false)
    setSolution("")
    setSelectedTicket(null)
  }

  const handleLogout = () => {
    signOut()
    router.push("/admin/login")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-700 border-red-200"
      case "Medium": return "bg-amber-100 text-amber-700 border-amber-200"
      case "Low": return "bg-emerald-100 text-emerald-700 border-emerald-200"
      default: return "bg-muted text-muted-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Open": return "bg-blue-100 text-blue-700 border-blue-200"
      case "In Progress": return "bg-amber-100 text-amber-700 border-amber-200"
      case "Resolved": return "bg-emerald-100 text-emerald-700 border-emerald-200"
      case "Closed": return "bg-muted text-muted-foreground"
      default: return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="min-h-screen bg-sidebar-background">
      {/* Admin Header */}
      <header className="sticky top-0 z-50 border-b border-sidebar-border bg-sidebar-background/95 backdrop-blur">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sidebar-primary">
              <Sparkles className="h-5 w-5 text-sidebar-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-sidebar-foreground">IT Support Admin Panel</h1>
              <p className="text-xs text-sidebar-foreground/60">Manage and resolve user issues</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-sidebar-foreground">{user?.name}</p>
              <p className="text-xs text-sidebar-foreground/60">{user?.email}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLogout}
              className="text-sidebar-foreground hover:bg-sidebar-accent"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="p-6">
        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-4 mb-6">
          <Card className="bg-card border-border">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Tickets</p>
                  <p className="text-2xl font-bold">{adminStats.totalTickets}</p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Ticket className="h-5 w-5 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Open</p>
                  <p className="text-2xl font-bold text-blue-600">{adminStats.openTickets}</p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <AlertTriangle className="h-5 w-5 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">In Progress</p>
                  <p className="text-2xl font-bold text-amber-600">{adminStats.inProgressTickets}</p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-amber-100 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Resolved</p>
                  <p className="text-2xl font-bold text-emerald-600">{adminStats.resolvedTickets}</p>
                </div>
                <div className="h-10 w-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <TicketCheck className="h-5 w-5 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tickets Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>All Tickets</CardTitle>
                <CardDescription>Manage and resolve user support tickets</CardDescription>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search tickets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-64"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                >
                  <option value="all">All Status</option>
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket No</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Issue</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id} className="cursor-pointer hover:bg-muted/50">
                    <TableCell className="font-mono font-medium text-xs">{ticket.ticketNo}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10">
                          <User className="h-3.5 w-3.5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{ticket.userName}</p>
                          <p className="text-xs text-muted-foreground">{ticket.userEmail}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[150px] truncate">{ticket.intent}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Building2 className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-sm">{ticket.department}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getPriorityColor(ticket.priority)}>
                        {ticket.priority}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(ticket.status)}>
                        {ticket.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedTicket(ticket)}
                        >
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        {ticket.status !== "Resolved" && ticket.status !== "Closed" && (
                          <Button
                            variant="default"
                            size="sm"
                            className="bg-emerald-600 hover:bg-emerald-700"
                            onClick={() => {
                              setSelectedTicket(ticket)
                              setResolveDialogOpen(true)
                            }}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1" />
                            Resolve
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Ticket Detail Dialog */}
        {selectedTicket && !resolveDialogOpen && (
          <Dialog open={!!selectedTicket} onOpenChange={() => setSelectedTicket(null)}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <span className="font-mono text-sm">{selectedTicket.ticketNo}</span>
                  <Badge variant="outline" className={getPriorityColor(selectedTicket.priority)}>
                    {selectedTicket.priority}
                  </Badge>
                  <Badge variant="outline" className={getStatusColor(selectedTicket.status)}>
                    {selectedTicket.status}
                  </Badge>
                </DialogTitle>
                <DialogDescription>{selectedTicket.intent}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                {/* User Info */}
                <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{selectedTicket.userName}</p>
                    <p className="text-sm text-muted-foreground">{selectedTicket.userEmail}</p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">User Message</Label>
                  <p className="mt-1 text-sm text-muted-foreground bg-muted rounded-lg p-3">
                    {selectedTicket.rawMessage}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm font-medium">Department</Label>
                    <p className="mt-1 text-sm">{selectedTicket.department}</p>
                  </div>
                  <div>
                    <Label className="text-sm font-medium">Source</Label>
                    <p className="mt-1 text-sm">{selectedTicket.source}</p>
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium">AI Analysis</Label>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {selectedTicket.priorityExplanation}
                  </p>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedTicket(null)}>
                  Close
                </Button>
                {selectedTicket.status !== "Resolved" && selectedTicket.status !== "Closed" && (
                  <Button
                    className="bg-emerald-600 hover:bg-emerald-700"
                    onClick={() => setResolveDialogOpen(true)}
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Mark as Resolved
                  </Button>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}

        {/* Resolve Dialog */}
        <Dialog open={resolveDialogOpen} onOpenChange={setResolveDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Resolve Ticket {selectedTicket?.ticketNo}</DialogTitle>
              <DialogDescription>
                Resolving issue for {selectedTicket?.userName}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4">
              <div>
                <Label htmlFor="solution">Solution</Label>
                <Textarea
                  id="solution"
                  placeholder="Describe how you resolved this issue..."
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  rows={4}
                />
              </div>

              <div className="flex items-start gap-2 text-xs text-muted-foreground bg-emerald-50 rounded-lg p-3">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-emerald-600" />
                <p>
                  {selectedTicket?.userName} will receive a thank you message at {selectedTicket?.userEmail} with the resolution details.
                </p>
              </div>
            </div>

            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setResolveDialogOpen(false)
                  setSolution("")
                }}
                disabled={isResolving}
              >
                Cancel
              </Button>
              <Button
                className="bg-emerald-600 hover:bg-emerald-700"
                onClick={handleResolve}
                disabled={!solution.trim() || isResolving}
              >
                {isResolving ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Resolving...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Resolve & Notify User
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
