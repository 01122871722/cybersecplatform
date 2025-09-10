"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, Download, FileText, Eye, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { ClientDashboardLayout } from "@/components/client-dashboard-layout"
import { ProtectedRoute } from "@/components/protected-route"

// Mock client reports data
const mockClientReports = [
  {
    id: "RPT-CLIENT-001",
    websiteName: "Company Website",
    websiteUrl: "https://company.com",
    reportType: "Vulnerability Scan",
    status: "completed",
    createdAt: "2024-01-15T10:30:00Z",
    size: "1.2 MB",
    vulnerabilities: {
      critical: 0,
      high: 2,
      medium: 5,
      low: 8,
    },
  },
  {
    id: "RPT-CLIENT-002",
    websiteName: "E-commerce Platform",
    websiteUrl: "https://shop.company.com",
    reportType: "Security Assessment",
    status: "completed",
    createdAt: "2024-01-14T15:20:00Z",
    size: "2.8 MB",
    vulnerabilities: {
      critical: 1,
      high: 3,
      medium: 7,
      low: 12,
    },
  },
  {
    id: "RPT-CLIENT-003",
    websiteName: "API Gateway",
    websiteUrl: "https://api.company.com",
    reportType: "Vulnerability Scan",
    status: "generating",
    createdAt: "2024-01-15T11:00:00Z",
    size: "Generating...",
    vulnerabilities: {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
    },
  },
]

export default function ClientReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredReports = mockClientReports.filter(
    (report) =>
      report.websiteName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.websiteUrl.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "generating":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "failed":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />
      case "generating":
        return <Clock className="w-4 h-4" />
      case "failed":
        return <AlertTriangle className="w-4 h-4" />
      default:
        return <FileText className="w-4 h-4" />
    }
  }

  const handleDownloadReport = (report: (typeof mockClientReports)[0]) => {
    // Mock download functionality
    const blob = new Blob(
      [
        `Security Report\n\nWebsite: ${report.websiteName}\nURL: ${report.websiteUrl}\nReport ID: ${report.id}\nGenerated: ${new Date(report.createdAt).toISOString()}\n\nVulnerabilities Summary:\n- Critical: ${report.vulnerabilities.critical}\n- High: ${report.vulnerabilities.high}\n- Medium: ${report.vulnerabilities.medium}\n- Low: ${report.vulnerabilities.low}\n\nThis is a demo report. In a real application, this would be a comprehensive PDF report.`,
      ],
      { type: "text/plain" },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${report.id}_security_report.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <ClientDashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Security Reports</h1>
              <p className="text-muted-foreground mt-1">View and download security reports for your websites</p>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                    <p className="text-2xl font-bold text-foreground">{mockClientReports.length}</p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold text-green-500">
                      {mockClientReports.filter((r) => r.status === "completed").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Generating</p>
                    <p className="text-2xl font-bold text-yellow-500">
                      {mockClientReports.filter((r) => r.status === "generating").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Reports List */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Your Security Reports</CardTitle>
              <CardDescription>Download and view security reports for your websites</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search reports..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="rounded-md border border-border/50">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Website</TableHead>
                      <TableHead>Report Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Vulnerabilities</TableHead>
                      <TableHead>Generated</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium text-foreground">{report.websiteName}</p>
                            <p className="text-sm text-muted-foreground">{report.websiteUrl}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-foreground">{report.reportType}</span>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(report.status)}>
                            <div className="flex items-center gap-1">
                              {getStatusIcon(report.status)}
                              {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                            </div>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              <span className="text-xs">{report.vulnerabilities.critical}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                              <span className="text-xs">{report.vulnerabilities.high}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                              <span className="text-xs">{report.vulnerabilities.medium}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="text-xs">{report.vulnerabilities.low}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <span className="text-sm text-foreground">
                              {new Date(report.createdAt).toLocaleDateString()}
                            </span>
                            <p className="text-xs text-muted-foreground">{report.size}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Button variant="ghost" size="sm" disabled={report.status !== "completed"}>
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDownloadReport(report)}
                              disabled={report.status !== "completed"}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {filteredReports.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No reports found matching your criteria.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </ClientDashboardLayout>
    </ProtectedRoute>
  )
}
