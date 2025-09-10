"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Settings, Database, Shield, Clock, Save, AlertTriangle, CheckCircle, Server, Activity } from "lucide-react"

export function SystemSettings() {
  const [systemConfig, setSystemConfig] = useState({
    scanFrequency: "daily",
    maxConcurrentScans: "5",
    retentionPeriod: "90",
    autoRemediation: false,
    maintenanceMode: false,
    debugLogging: false,
    apiRateLimit: "1000",
    sessionTimeout: "30",
  })

  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    // Simulate API call
    setTimeout(() => {
      alert("System settings updated successfully!")
      setIsLoading(false)
    }, 1000)
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setSystemConfig((prev) => ({ ...prev, [field]: value }))
  }

  // Mock system status
  const systemStatus = {
    uptime: "15 days, 8 hours",
    version: "v2.1.4",
    lastUpdate: "2024-01-10",
    database: "healthy",
    storage: "78% used",
    memory: "45% used",
    cpu: "23% used",
  }

  return (
    <div className="space-y-6">
      {/* System Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            System Status
          </CardTitle>
          <CardDescription>Current system health and performance metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">System Uptime</p>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <p className="font-medium">{systemStatus.uptime}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Version</p>
              <div className="flex items-center gap-2">
                <Badge variant="outline">{systemStatus.version}</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Database</p>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <p className="font-medium capitalize">{systemStatus.database}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Storage Usage</p>
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-blue-500" />
                <p className="font-medium">{systemStatus.storage}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Scan Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Scan Configuration
          </CardTitle>
          <CardDescription>Configure automated security scanning settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="scanFrequency">Default Scan Frequency</Label>
              <Select
                value={systemConfig.scanFrequency}
                onValueChange={(value) => handleInputChange("scanFrequency", value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hourly">Hourly</SelectItem>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxScans">Max Concurrent Scans</Label>
              <Input
                id="maxScans"
                type="number"
                value={systemConfig.maxConcurrentScans}
                onChange={(e) => handleInputChange("maxConcurrentScans", e.target.value)}
                min="1"
                max="20"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="retention">Data Retention Period (days)</Label>
            <Input
              id="retention"
              type="number"
              value={systemConfig.retentionPeriod}
              onChange={(e) => handleInputChange("retentionPeriod", e.target.value)}
              min="30"
              max="365"
            />
            <p className="text-sm text-muted-foreground">How long to keep scan results and vulnerability data</p>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-medium">Auto-Remediation</p>
              <p className="text-sm text-muted-foreground">Automatically attempt to fix low-risk vulnerabilities</p>
            </div>
            <Switch
              checked={systemConfig.autoRemediation}
              onCheckedChange={(value) => handleInputChange("autoRemediation", value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* System Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            System Configuration
          </CardTitle>
          <CardDescription>Advanced system settings and performance tuning</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="apiRateLimit">API Rate Limit (requests/hour)</Label>
              <Input
                id="apiRateLimit"
                type="number"
                value={systemConfig.apiRateLimit}
                onChange={(e) => handleInputChange("apiRateLimit", e.target.value)}
                min="100"
                max="10000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
              <Input
                id="sessionTimeout"
                type="number"
                value={systemConfig.sessionTimeout}
                onChange={(e) => handleInputChange("sessionTimeout", e.target.value)}
                min="5"
                max="480"
              />
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-medium">Maintenance Mode</p>
              <p className="text-sm text-muted-foreground">Temporarily disable scanning for system maintenance</p>
            </div>
            <Switch
              checked={systemConfig.maintenanceMode}
              onCheckedChange={(value) => handleInputChange("maintenanceMode", value)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-medium">Debug Logging</p>
              <p className="text-sm text-muted-foreground">Enable detailed logging for troubleshooting</p>
            </div>
            <Switch
              checked={systemConfig.debugLogging}
              onCheckedChange={(value) => handleInputChange("debugLogging", value)}
            />
          </div>

          {systemConfig.maintenanceMode && (
            <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                <p className="font-medium text-yellow-800 dark:text-yellow-400">Maintenance Mode Active</p>
              </div>
              <p className="text-sm text-yellow-700 dark:text-yellow-300">
                All automated scans are currently disabled. Users can still access reports and historical data.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Database Management */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="w-5 h-5" />
            Database Management
          </CardTitle>
          <CardDescription>Database maintenance and optimization tools</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline">
              <Database className="w-4 h-4 mr-2" />
              Backup Database
            </Button>
            <Button variant="outline">
              <Activity className="w-4 h-4 mr-2" />
              Optimize Tables
            </Button>
            <Button variant="outline">
              <Clock className="w-4 h-4 mr-2" />
              Cleanup Old Data
            </Button>
          </div>

          <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <p className="font-medium text-blue-800 dark:text-blue-400">Last Backup</p>
            </div>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Database was last backed up on January 15, 2024 at 2:00 AM UTC. Next scheduled backup: January 16, 2024 at
              2:00 AM UTC.
            </p>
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
