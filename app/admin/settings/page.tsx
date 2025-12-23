"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/context/auth-context"
import { Store, Bell, Shield, Save } from "lucide-react"

export default function AdminSettingsPage() {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      router.push("/login")
    }
  }, [user, isLoading, router])

  if (isLoading || !user || user.role !== "admin") {
    return null
  }

  return (
    <div className="min-h-screen flex bg-background">
      <AdminSidebar />

      {/* Increased padding to push content further from edges */}
      <main className="flex-1 p-8 lg:p-12 ml-0 lg:ml-64 transition-all">
        <div className="max-w-3xl mx-auto">
          
          {/* Header */}
          <div className="mb-10">
            <h1 className="text-3xl font-extrabold tracking-tight mb-2">Settings</h1>
            <p className="text-muted-foreground text-lg">Manage your store settings and security preferences</p>
          </div>

          {/* Settings Sections */}
          <div className="space-y-8">
            
            {/* Store Settings */}
            <div className="glass-card rounded-2xl p-8 border border-border/40 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Store className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Store Information</h2>
                  <p className="text-sm text-muted-foreground">Basic store details and branding</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="storeName" className="text-sm font-semibold">Store Name</Label>
                    <Input id="storeName" defaultValue="NexaShop" className="bg-secondary/30 border-border/50 focus:bg-secondary/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="storeEmail" className="text-sm font-semibold">Store Email</Label>
                    <Input
                      id="storeEmail"
                      type="email"
                      defaultValue="hello@nexashop.com"
                      className="bg-secondary/30 border-border/50 focus:bg-secondary/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="storeDescription" className="text-sm font-semibold">Store Description</Label>
                  <Input
                    id="storeDescription"
                    defaultValue="Premium e-commerce destination for quality products"
                    className="bg-secondary/30 border-border/50 focus:bg-secondary/50"
                  />
                </div>
              </div>
            </div>

            {/* Notification Settings */}
            <div className="glass-card rounded-2xl p-8 border border-border/40 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Bell className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Notifications</h2>
                  <p className="text-sm text-muted-foreground">Email and alert preferences</p>
                </div>
              </div>
              
              <div className="space-y-3">
                {[
                  { label: "New order notifications", description: "Get notified when a new order is placed" },
                  { label: "Low stock alerts", description: "Alert when product stock falls below threshold" },
                  { label: "Customer reviews", description: "Notification for new product reviews" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between p-4 bg-secondary/20 border border-border/30 rounded-xl">
                    <div>
                      <p className="font-bold text-sm">{item.label}</p>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    <button className="w-11 h-6 rounded-full bg-primary relative shadow-inner">
                      <span className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white shadow-sm" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Security */}
            <div className="glass-card rounded-2xl p-8 border border-border/40 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">Security</h2>
                  <p className="text-sm text-muted-foreground">Password and account security</p>
                </div>
              </div>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword" className="text-sm font-semibold">Current Password</Label>
                  <Input id="currentPassword" type="password" className="bg-secondary/30 border-border/50" />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="newPassword" className="text-sm font-semibold">New Password</Label>
                    <Input id="newPassword" type="password" className="bg-secondary/30 border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-semibold">Confirm Password</Label>
                    <Input id="confirmPassword" type="password" className="bg-secondary/30 border-border/50" />
                  </div>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex justify-end pt-4">
              <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground px-8 h-12 text-lg font-bold glow-cyan">
                <Save className="w-5 h-5 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}