"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Search, Download, FileText, Calendar, Clock, Eye, Plus, AlertTriangle, CheckCircle } from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { ReportGenerator } from "@/components/report-generator"
import { ReportViewer } from "@/components/report-viewer"
import { ProtectedRoute } from "@/components/protected-route"

// Mock reports data
const mockReports = [
  {
    id: "RPT-2024-001",
    title: "Monthly Security Assessment - January 2024",
    type: "executive",
    status: "completed",
    createdAt: "2024-01-15T10:30:00Z",
    generatedBy: "Admin User",
    size: "2.4 MB",
    format: "PDF",
    scanPeriod: "2024-01-01 to 2024-01-31",
    vulnerabilities: {
      critical: 12,
      high: 34,
      medium: 89,
      low: 112,
    },
  },
  {
    id: "RPT-2024-002",
    title: "Technical Vulnerability Report - API Security",
    type: "technical",
    status: "completed",
    createdAt: "2024-01-14T15:20:00Z",
    generatedBy: "Security Team",
    size: "5.7 MB",
    format: "PDF",
    scanPeriod: "2024-01-10 to 2024-01-14",
    vulnerabilities: {
      critical: 3,
      high: 8,
      medium: 15,
      low: 22,
    },
  },
  {
    id: "RPT-2024-003",
    title: "Compliance Report - SOC 2 Type II",
    type: "compliance",
    status: "generating",
    createdAt: "2024-01-15T09:15:00Z",
    generatedBy: "Compliance Officer",
    size: "Generating...",
    format: "PDF",
    scanPeriod: "2023-12-01 to 2024-01-15",
    vulnerabilities: {
      critical: 0,
      high: 2,
      medium: 8,
      low: 15,
    },
  },
  {
    id: "RPT-2024-004",
    title: "Weekly Security Summary",
    type: "summary",
    status: "completed",
    createdAt: "2024-01-13T11:45:00Z",
    generatedBy: "Automated System",
    size: "1.2 MB",
    format: "PDF",
    scanPeriod: "2024-01-07 to 2024-01-13",
    vulnerabilities: {
      critical: 1,
      high: 5,
      medium: 12,
      low: 18,
    },
  },
  {
    id: "RPT-2024-005",
    title: "Penetration Test Results - Q1 2024",
    type: "pentest",
    status: "completed",
    createdAt: "2024-01-12T09:00:00Z",
    generatedBy: "External Auditor",
    size: "8.9 MB",
    format: "PDF",
    scanPeriod: "2024-01-01 to 2024-01-12",
    vulnerabilities: {
      critical: 5,
      high: 12,
      medium: 28,
      low: 45,
    },
  },
]

export default function ReportsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedReport, setSelectedReport] = useState<(typeof mockReports)[0] | null>(null)
  const [showGenerator, setShowGenerator] = useState(false)

  const filteredReports = mockReports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      report.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || report.type === typeFilter
    const matchesStatus = statusFilter === "all" || report.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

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

  const downloadReport = (report: (typeof mockReports)[0]) => {
    // Mock download functionality
    alert(`Downloading ${report.title}...`)
  }

  const totalReports = mockReports.length
  const completedReports = mockReports.filter((r) => r.status === "completed").length
  const generatingReports = mockReports.filter((r) => r.status === "generating").length

  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <DashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Security Reports</h1>
              <p className="text-muted-foreground mt-1">Generate, view, and manage comprehensive security reports</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <Calendar className="w-4 h-4 mr-2" />
                Schedule Report
              </Button>
              <Dialog open={showGenerator} onOpenChange={setShowGenerator}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Generate New Report</DialogTitle>
                    <DialogDescription>
                      Create a customized security report based on your requirements
                    </DialogDescription>
                  </DialogHeader>
                  <ReportGenerator onClose={() => setShowGenerator(false)} />
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Reports</p>
                    <p className="text-2xl font-bold text-foreground">{totalReports}</p>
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
                    <p className="text-2xl font-bold text-green-500">{completedReports}</p>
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
                    <p className="text-2xl font-bold text-yellow-500">{generatingReports}</p>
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
              <CardTitle>Report History</CardTitle>
              <CardDescription>Browse and manage your security reports</CardDescription>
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
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="executive">Executive</SelectItem>
                    <SelectItem value="technical">Technical</SelectItem>
                    <SelectItem value="compliance">Compliance</SelectItem>
                    <SelectItem value="summary">Summary</SelectItem>
                    <SelectItem value="pentest">Penetration Test</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="generating">Generating</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Reports Table */}
              <div className="rounded-md border border-border/50">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Period</TableHead>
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
                            <p className="font-medium text-foreground">{report.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {report.id} • {report.size} • {report.format}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getTypeColor(report.type)}>
                            {report.type.charAt(0).toUpperCase() + report.type.slice(1)}
                          </Badge>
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
                          <span className="text-sm text-muted-foreground">{report.scanPeriod}</span>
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
                            <p className="text-xs text-muted-foreground">by {report.generatedBy}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setSelectedReport(report)}
                                  disabled={report.status !== "completed"}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                <DialogHeader>
                                  <DialogTitle>Report Preview</DialogTitle>
                                  <DialogDescription>Preview of {report.title}</DialogDescription>
                                </DialogHeader>
                                {selectedReport && <ReportViewer report={selectedReport} />}
                              </DialogContent>
                            </Dialog>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => downloadReport(report)}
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
      </DashboardLayout>
    </ProtectedRoute>
  )
}
