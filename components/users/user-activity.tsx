"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Activity, User, Shield, FileText, Settings, LogIn, LogOut, AlertTriangle, CheckCircle } from "lucide-react"

// Mock activity data
const mockActivities = [
  {
    id: "1",
    user: "John Doe",
    action: "login",
    description: "Logged in from Chrome on Windows",
    timestamp: "2024-01-15T10:30:00Z",
    ip: "192.168.1.100",
    status: "success",
  },
  {
    id: "2",
    user: "Jane Smith",
    action: "scan_created",
    description: "Created new vulnerability scan for api.company.com",
    timestamp: "2024-01-15T10:15:00Z",
    ip: "192.168.1.101",
    status: "success",
  },
  {
    id: "3",
    user: "Mike Johnson",
    action: "report_generated",
    description: "Generated monthly security report",
    timestamp: "2024-01-15T09:45:00Z",
    ip: "192.168.1.102",
    status: "success",
  },
  {
    id: "4",
    user: "Admin User",
    action: "user_created",
    description: "Created new user account for Sarah Wilson",
    timestamp: "2024-01-15T09:30:00Z",
    ip: "192.168.1.100",
    status: "success",
  },
  {
    id: "5",
    user: "Jane Smith",
    action: "settings_updated",
    description: "Updated notification preferences",
    timestamp: "2024-01-15T09:15:00Z",
    ip: "192.168.1.101",
    status: "success",
  },
  {
    id: "6",
    user: "Unknown",
    action: "login_failed",
    description: "Failed login attempt with invalid credentials",
    timestamp: "2024-01-15T08:45:00Z",
    ip: "203.0.113.1",
    status: "failed",
  },
  {
    id: "7",
    user: "Mike Johnson",
    action: "vulnerability_resolved",
    description: "Marked SQL injection vulnerability as resolved",
    timestamp: "2024-01-15T08:30:00Z",
    ip: "192.168.1.102",
    status: "success",
  },
  {
    id: "8",
    user: "David Brown",
    action: "logout",
    description: "Logged out from Safari on iPhone",
    timestamp: "2024-01-15T08:00:00Z",
    ip: "192.168.1.103",
    status: "success",
  },
]

export function UserActivity() {
  const getActionIcon = (action: string) => {
    switch (action) {
      case "login":
        return <LogIn className="w-4 h-4 text-green-500" />
      case "logout":
        return <LogOut className="w-4 h-4 text-gray-500" />
      case "login_failed":
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      case "scan_created":
        return <Shield className="w-4 h-4 text-blue-500" />
      case "report_generated":
        return <FileText className="w-4 h-4 text-purple-500" />
      case "user_created":
        return <User className="w-4 h-4 text-green-500" />
      case "settings_updated":
        return <Settings className="w-4 h-4 text-orange-500" />
      case "vulnerability_resolved":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      default:
        return <Activity className="w-4 h-4 text-gray-500" />
    }
  }

  const getActionColor = (action: string) => {
    switch (action) {
      case "login":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "logout":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
      case "login_failed":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "scan_created":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
      case "report_generated":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400"
      case "user_created":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "settings_updated":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400"
      case "vulnerability_resolved":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "failed":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "warning":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const formatActionName = (action: string) => {
    return action
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <div className="space-y-6">
      {/* Activity Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                <LogIn className="w-5 h-5 text-green-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Logins Today</p>
                <p className="text-lg font-bold">24</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-blue-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Scans Created</p>
                <p className="text-lg font-bold">8</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Reports Generated</p>
                <p className="text-lg font-bold">3</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Failed Attempts</p>
                <p className="text-lg font-bold">2</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity Log */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest user actions and system events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-border/50">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockActivities.map((activity) => (
                  <TableRow key={activity.id}>
                    <TableCell>
                      <Badge variant="outline" className={getActionColor(activity.action)}>
                        <div className="flex items-center gap-1">
                          {getActionIcon(activity.action)}
                          {formatActionName(activity.action)}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{activity.user}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">{activity.description}</span>
                    </TableCell>
                    <TableCell>
                      <code className="text-sm">{activity.ip}</code>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={getStatusColor(activity.status)}>
                        {activity.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {new Date(activity.timestamp).toLocaleString()}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
