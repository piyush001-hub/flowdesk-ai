"use client"

import React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Sparkles, Shield, Lock, User, Mail, Loader2, ArrowLeft } from "lucide-react"

export default function AdminLoginPage() {
  const router = useRouter()
  const { signIn, isAuthenticated, user } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  // Redirect if already authenticated as admin
  if (isAuthenticated && user?.role === "admin") {
    router.push("/admin")
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // Basic validation
    if (!formData.name.trim()) {
      setError("Please enter your full name")
      setIsLoading(false)
      return
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setError("Please enter a valid email address")
      setIsLoading(false)
      return
    }
    if (!formData.password) {
      setError("Please enter your password")
      setIsLoading(false)
      return
    }

    // Sign in as admin
    const success = await signIn(formData.name, formData.email, formData.password, "admin")
    
    if (success) {
      router.push("/admin")
    } else {
      setError("Sign in failed. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen animated-gradient-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => router.push("/login")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to User Login
        </Button>

        {/* Logo and Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-sidebar-background to-sidebar-accent mb-4">
            <Sparkles className="h-8 w-8 text-sidebar-foreground" />
          </div>
          <h1 className="text-2xl font-bold text-foreground">IT Staff Portal</h1>
          <p className="text-muted-foreground mt-1">FlowDesk AI Admin Panel</p>
        </div>

        {/* Sign In Card */}
        <Card className="border-sidebar-border/30 shadow-xl">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-xl">Admin Sign In</CardTitle>
            <CardDescription>
              Sign in to manage and resolve IT support tickets
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Full Name
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-sidebar-background hover:bg-sidebar-accent text-sidebar-foreground"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In to Admin Panel"
                )}
              </Button>
            </form>

            {/* Security Note */}
            <div className="mt-6 flex items-start gap-2 text-xs text-muted-foreground bg-muted/50 rounded-lg p-3">
              <Shield className="h-4 w-4 shrink-0 mt-0.5 text-primary" />
              <p>
                Admin access is restricted to IT staff only. All actions are logged for security purposes.
              </p>
            </div>

            {/* Demo Note */}
            <div className="mt-4 text-center text-xs text-muted-foreground">
              <p>Demo Mode: Any password will work</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
