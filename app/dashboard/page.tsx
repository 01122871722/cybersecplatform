"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Shield,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp,
  Scan,
  Server,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { VulnerabilityChart } from "@/components/vulnerability-chart"
import { TrendChart } from "@/components/trend-chart"
import { ProtectedRoute } from "@/components/protected-route"

// Mock data for demonstration
const mockStats = {
  totalVulnerabilities: 247,
  criticalIssues: 12,
  highIssues: 34,
  mediumIssues: 89,
  lowIssues: 112,
  lastScanDate: "2024-01-15T10:30:00Z",
  totalScans: 1456,
  activeUsers: 23,
  serversMonitored: 45,
}

const mockRecentScans = [
  {
    id: 1,
    target: "api.company.com",
    status: "completed",
    vulnerabilities: 8,
    severity: "high",
    timestamp: "2024-01-15T09:15:00Z",
  },
  {
    id: 2,
    target: "app.company.com",
    status: "completed",
    vulnerabilities: 3,
    severity: "medium",
    timestamp: "2024-01-15T08:45:00Z",
  },
  {
    id: 3,
    target: "admin.company.com",
    status: "scanning",
    vulnerabilities: 0,
    severity: "unknown",
    timestamp: "2024-01-15T10:20:00Z",
  },
]

export default function DashboardPage() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("7d")

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500"
      case "high":
        return "bg-orange-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return (
          <Badge variant="outline" className="text-green-600 border-green-600">
            Completed
          </Badge>
        )
      case "scanning":
        return (
          <Badge variant="outline" className="text-blue-600 border-blue-600">
            Scanning
          </Badge>
        )
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Security Dashboard</h1>
              <p className="text-muted-foreground mt-1">Monitor your infrastructure security in real-time</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm">
                <Activity className="w-4 h-4 mr-2" />
                View Reports
              </Button>
              <Button className="bg-primary hover:bg-primary/90">
                <Scan className="w-4 h-4 mr-2" />
                Start New Scan
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Vulnerabilities</CardTitle>
                <Shield className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{mockStats.totalVulnerabilities}</div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <ArrowUpRight className="w-3 h-3 text-red-500 mr-1" />
                  +12% from last week
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
                <AlertTriangle className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-500">{mockStats.criticalIssues}</div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <ArrowDownRight className="w-3 h-3 text-green-500 mr-1" />
                  -3% from last week
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Scans</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">3</div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <TrendingUp className="w-3 h-3 text-blue-500 mr-1" />2 scheduled
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Servers Monitored</CardTitle>
                <Server className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{mockStats.serversMonitored}</div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <CheckCircle className="w-3 h-3 text-green-500 mr-1" />
                  All online
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Vulnerability Distribution</CardTitle>
                <CardDescription>Breakdown of vulnerabilities by severity level</CardDescription>
              </CardHeader>
              <CardContent>
                <VulnerabilityChart data={mockStats} />
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Security Trends</CardTitle>
                <CardDescription>Vulnerability detection over the past 30 days</CardDescription>
              </CardHeader>
              <CardContent>
                <TrendChart />
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 border-border/50">
              <CardHeader>
                <CardTitle>Recent Scans</CardTitle>
                <CardDescription>Latest security scans and their results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentScans.map((scan) => (
                    <div
                      key={scan.id}
                      className="flex items-center justify-between p-4 border border-border/50 rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-3 h-3 rounded-full ${getSeverityColor(scan.severity)}`} />
                        <div>
                          <p className="font-medium text-foreground">{scan.target}</p>
                          <p className="text-sm text-muted-foreground">{new Date(scan.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        {scan.status === "completed" && (
                          <span className="text-sm text-muted-foreground">{scan.vulnerabilities} issues found</span>
                        )}
                        {getStatusBadge(scan.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Security Score</CardTitle>
                <CardDescription>Overall security health of your infrastructure</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">87</div>
                  <p className="text-sm text-muted-foreground">Security Score</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Critical Issues</span>
                      <span className="text-red-500">12</span>
                    </div>
                    <Progress value={12} max={50} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>High Issues</span>
                      <span className="text-orange-500">34</span>
                    </div>
                    <Progress value={34} max={100} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Medium Issues</span>
                      <span className="text-yellow-500">89</span>
                    </div>
                    <Progress value={89} max={200} className="h-2" />
                  </div>
                </div>

                <Button variant="outline" className="w-full bg-transparent">
                  View Detailed Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
