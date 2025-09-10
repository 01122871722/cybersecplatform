"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Bell, Mail, Smartphone, AlertTriangle, Shield, Activity, Save } from "lucide-react"

export function NotificationSettings() {
  const [notifications, setNotifications] = useState({
    email: {
      criticalVulnerabilities: true,
      scanComplete: true,
      weeklyReports: true,
      systemUpdates: false,
      marketingEmails: false,
    },
    push: {
      criticalVulnerabilities: true,
      scanComplete: false,
      systemAlerts: true,
      maintenanceNotices: true,
    },
    frequency: {
      digestFrequency: "daily",
      reportFrequency: "weekly",
    },
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleEmailToggle = (key: string, value: boolean) => {
    setNotifications((prev) => ({
      ...prev,
      email: { ...prev.email, [key]: value },
    }))
  }

  const handlePushToggle = (key: string, value: boolean) => {
    setNotifications((prev) => ({
      ...prev,
      push: { ...prev.push, [key]: value },
    }))
  }

  const handleFrequencyChange = (key: string, value: string) => {
    setNotifications((prev) => ({
      ...prev,
      frequency: { ...prev.frequency, [key]: value },
    }))
  }

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      alert("Notification settings updated successfully!")
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Email Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="w-5 h-5" />
            Email Notifications
          </CardTitle>
          <CardDescription>Configure which email notifications you want to receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <p className="font-medium">Critical Vulnerabilities</p>
              </div>
              <p className="text-sm text-muted-foreground">Immediate alerts for critical security issues</p>
            </div>
            <Switch
              checked={notifications.email.criticalVulnerabilities}
              onCheckedChange={(value) => handleEmailToggle("criticalVulnerabilities", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-500" />
                <p className="font-medium">Scan Complete</p>
              </div>
              <p className="text-sm text-muted-foreground">Notifications when security scans finish</p>
            </div>
            <Switch
              checked={notifications.email.scanComplete}
              onCheckedChange={(value) => handleEmailToggle("scanComplete", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-500" />
                <p className="font-medium">Weekly Reports</p>
              </div>
              <p className="text-sm text-muted-foreground">Weekly security summary reports</p>
            </div>
            <Switch
              checked={notifications.email.weeklyReports}
              onCheckedChange={(value) => handleEmailToggle("weeklyReports", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-orange-500" />
                <p className="font-medium">System Updates</p>
              </div>
              <p className="text-sm text-muted-foreground">Platform updates and new features</p>
            </div>
            <Switch
              checked={notifications.email.systemUpdates}
              onCheckedChange={(value) => handleEmailToggle("systemUpdates", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-purple-500" />
                <p className="font-medium">Marketing Emails</p>
              </div>
              <p className="text-sm text-muted-foreground">Product updates and security tips</p>
            </div>
            <Switch
              checked={notifications.email.marketingEmails}
              onCheckedChange={(value) => handleEmailToggle("marketingEmails", value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Push Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="w-5 h-5" />
            Push Notifications
          </CardTitle>
          <CardDescription>Configure browser and mobile push notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-500" />
                <p className="font-medium">Critical Vulnerabilities</p>
              </div>
              <p className="text-sm text-muted-foreground">Instant push alerts for critical issues</p>
            </div>
            <Switch
              checked={notifications.push.criticalVulnerabilities}
              onCheckedChange={(value) => handlePushToggle("criticalVulnerabilities", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-blue-500" />
                <p className="font-medium">Scan Complete</p>
              </div>
              <p className="text-sm text-muted-foreground">Push notifications when scans finish</p>
            </div>
            <Switch
              checked={notifications.push.scanComplete}
              onCheckedChange={(value) => handlePushToggle("scanComplete", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-orange-500" />
                <p className="font-medium">System Alerts</p>
              </div>
              <p className="text-sm text-muted-foreground">Important system notifications</p>
            </div>
            <Switch
              checked={notifications.push.systemAlerts}
              onCheckedChange={(value) => handlePushToggle("systemAlerts", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-500" />
                <p className="font-medium">Maintenance Notices</p>
              </div>
              <p className="text-sm text-muted-foreground">Scheduled maintenance notifications</p>
            </div>
            <Switch
              checked={notifications.push.maintenanceNotices}
              onCheckedChange={(value) => handlePushToggle("maintenanceNotices", value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Notification Frequency */}
      <Card>
        <CardHeader>
          <CardTitle>Notification Frequency</CardTitle>
          <CardDescription>Control how often you receive notifications</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Digest Frequency</label>
              <Select
                value={notifications.frequency.digestFrequency}
                onValueChange={(value) => handleFrequencyChange("digestFrequency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="realtime">Real-time</SelectItem>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Report Frequency</label>
              <Select
                value={notifications.frequency.reportFrequency}
                onValueChange={(value) => handleFrequencyChange("reportFrequency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="never">Never</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isLoading}>
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
