"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { Download, FileText, Calendar, Target, Shield, AlertTriangle } from "lucide-react"

interface Report {
  id: string
  title: string
  type: string
  status: string
  createdAt: string
  generatedBy: string
  size: string
  format: string
  scanPeriod: string
  vulnerabilities: {
    critical: number
    high: number
    medium: number
    low: number
  }
}

interface ReportViewerProps {
  report: Report
}

export function ReportViewer({ report }: ReportViewerProps) {
  const totalVulnerabilities = Object.values(report.vulnerabilities).reduce((sum, count) => sum + count, 0)

  const vulnerabilityData = [
    { name: "Critical", value: report.vulnerabilities.critical, color: "#ef4444" },
    { name: "High", value: report.vulnerabilities.high, color: "#f97316" },
    { name: "Medium", value: report.vulnerabilities.medium, color: "#eab308" },
    { name: "Low", value: report.vulnerabilities.low, color: "#3b82f6" },
  ]

  const trendData = [
    { date: "Week 1", vulnerabilities: 45, resolved: 32 },
    { date: "Week 2", vulnerabilities: 52, resolved: 28 },
    { date: "Week 3", vulnerabilities: 38, resolved: 45 },
    { date: "Week 4", vulnerabilities: totalVulnerabilities, resolved: 35 },
  ]

  const getTypeColor = (type: string) => {
    switch (type) {
      case "executive":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400"
      case "technical":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
      case "compliance":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "summary":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400"
      case "pentest":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  return (
    <div className="space-y-6">
      {/* Report Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <Badge variant="outline" className={getTypeColor(report.type)}>
              {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
            </Badge>
            <span className="text-sm text-muted-foreground">{report.id}</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground">{report.title}</h2>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {report.scanPeriod}
            </div>
            <div className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              {report.size}
            </div>
          </div>
        </div>
        <Button>
          <Download className="w-4 h-4 mr-2" />
          Download {report.format.toUpperCase()}
        </Button>
      </div>

      {/* Executive Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Executive Summary
          </CardTitle>
          <CardDescription>High-level overview of security findings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-foreground mb-2">Security Posture</h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Overall Security Score</span>
                    <span className="font-medium">78/100</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">Risk Assessment</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The security assessment identified {totalVulnerabilities} vulnerabilities across the scanned
                  infrastructure. Immediate attention is required for {report.vulnerabilities.critical} critical and{" "}
                  {report.vulnerabilities.high} high-severity issues.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-foreground mb-2">Key Findings</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 bg-red-50 dark:bg-red-900/20 rounded">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-red-500" />
                      <span className="text-sm">Critical Issues</span>
                    </div>
                    <span className="font-medium text-red-500">{report.vulnerabilities.critical}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-orange-50 dark:bg-orange-900/20 rounded">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-orange-500" />
                      <span className="text-sm">High Priority</span>
                    </div>
                    <span className="font-medium text-orange-500">{report.vulnerabilities.high}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Vulnerability Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Vulnerability Distribution</CardTitle>
            <CardDescription>Breakdown by severity level</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={vulnerabilityData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {vulnerabilityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {vulnerabilityData.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-sm text-muted-foreground">
                    {entry.name} ({entry.value})
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Vulnerability Trends</CardTitle>
            <CardDescription>Discovery and resolution over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                  <XAxis dataKey="date" className="text-muted-foreground" />
                  <YAxis className="text-muted-foreground" />
                  <Tooltip />
                  <Bar dataKey="vulnerabilities" fill="#ef4444" name="New Vulnerabilities" />
                  <Bar dataKey="resolved" fill="#22c55e" name="Resolved Issues" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Key Recommendations
          </CardTitle>
          <CardDescription>Priority actions to improve security posture</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-l-4 border-red-500 pl-4">
              <h4 className="font-medium text-foreground">Immediate Action Required</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Address {report.vulnerabilities.critical} critical vulnerabilities, particularly SQL injection and XSS
                issues that could lead to data breaches.
              </p>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="font-medium text-foreground">Short-term Improvements</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Implement security headers, update vulnerable dependencies, and strengthen authentication mechanisms.
              </p>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-medium text-foreground">Long-term Strategy</h4>
              <p className="text-sm text-muted-foreground mt-1">
                Establish regular security assessments, implement automated vulnerability scanning, and provide security
                training for development teams.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Metadata */}
      <Card>
        <CardHeader>
          <CardTitle>Report Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Generated By</p>
              <p className="font-medium">{report.generatedBy}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Generated On</p>
              <p className="font-medium">{new Date(report.createdAt).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Report Format</p>
              <p className="font-medium">{report.format.toUpperCase()}</p>
            </div>
            <div>
              <p className="text-muted-foreground">File Size</p>
              <p className="font-medium">{report.size}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
