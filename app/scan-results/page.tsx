"use client"

import { useState, useMemo } from "react"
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
import {
  Search,
  Download,
  AlertTriangle,
  Shield,
  Clock,
  CheckCircle,
  ExternalLink,
  FileText,
  Bug,
  Zap,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { VulnerabilityDetail } from "@/components/vulnerability-detail"

// Mock vulnerability data
const mockVulnerabilities = [
  {
    id: "CVE-2024-0001",
    title: "SQL Injection in Login Form",
    description: "The login form is vulnerable to SQL injection attacks through the username parameter.",
    severity: "critical",
    cvssScore: 9.8,
    target: "api.company.com/login",
    category: "Injection",
    status: "open",
    discoveredAt: "2024-01-15T10:30:00Z",
    lastSeen: "2024-01-15T10:30:00Z",
    impact: "High",
    exploitability: "High",
    recommendation: "Use parameterized queries and input validation to prevent SQL injection attacks.",
    references: ["https://owasp.org/www-community/attacks/SQL_Injection"],
  },
  {
    id: "CVE-2024-0002",
    title: "Cross-Site Scripting (XSS) in Comments",
    description: "User input in comment fields is not properly sanitized, allowing XSS attacks.",
    severity: "high",
    cvssScore: 7.4,
    target: "app.company.com/comments",
    category: "XSS",
    status: "in-progress",
    discoveredAt: "2024-01-14T15:20:00Z",
    lastSeen: "2024-01-15T09:15:00Z",
    impact: "Medium",
    exploitability: "High",
    recommendation: "Implement proper input sanitization and output encoding for user-generated content.",
    references: ["https://owasp.org/www-community/attacks/xss/"],
  },
  {
    id: "CVE-2024-0003",
    title: "Insecure Direct Object Reference",
    description: "API endpoints expose internal object references without proper authorization checks.",
    severity: "high",
    cvssScore: 8.1,
    target: "api.company.com/users/{id}",
    category: "Access Control",
    status: "open",
    discoveredAt: "2024-01-13T11:45:00Z",
    lastSeen: "2024-01-15T08:30:00Z",
    impact: "High",
    exploitability: "Medium",
    recommendation: "Implement proper authorization checks and use indirect object references.",
    references: ["https://owasp.org/www-community/vulnerabilities/Insecure_Direct_Object_References"],
  },
  {
    id: "CVE-2024-0004",
    title: "Missing Security Headers",
    description: "Web application is missing important security headers like CSP and HSTS.",
    severity: "medium",
    cvssScore: 5.3,
    target: "app.company.com",
    category: "Security Misconfiguration",
    status: "resolved",
    discoveredAt: "2024-01-12T09:00:00Z",
    lastSeen: "2024-01-14T16:20:00Z",
    impact: "Low",
    exploitability: "Medium",
    recommendation: "Configure proper security headers including CSP, HSTS, and X-Frame-Options.",
    references: ["https://owasp.org/www-project-secure-headers/"],
  },
  {
    id: "CVE-2024-0005",
    title: "Weak Password Policy",
    description: "Password policy allows weak passwords that are easily guessable.",
    severity: "medium",
    cvssScore: 4.7,
    target: "auth.company.com",
    category: "Authentication",
    status: "open",
    discoveredAt: "2024-01-11T14:30:00Z",
    lastSeen: "2024-01-15T07:45:00Z",
    impact: "Medium",
    exploitability: "Low",
    recommendation: "Implement strong password policy with minimum length, complexity requirements, and rate limiting.",
    references: ["https://owasp.org/www-community/controls/Password_Policy"],
  },
  {
    id: "CVE-2024-0006",
    title: "Information Disclosure in Error Messages",
    description: "Detailed error messages reveal sensitive information about the system architecture.",
    severity: "low",
    cvssScore: 3.1,
    target: "api.company.com/error",
    category: "Information Disclosure",
    status: "open",
    discoveredAt: "2024-01-10T16:15:00Z",
    lastSeen: "2024-01-15T06:30:00Z",
    impact: "Low",
    exploitability: "Low",
    recommendation: "Implement generic error messages and proper error handling to avoid information leakage.",
    references: ["https://owasp.org/www-community/Improper_Error_Handling"],
  },
]

export default function ScanResultsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [severityFilter, setSeverityFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedVulnerability, setSelectedVulnerability] = useState<(typeof mockVulnerabilities)[0] | null>(null)

  const filteredVulnerabilities = useMemo(() => {
    return mockVulnerabilities.filter((vuln) => {
      const matchesSearch =
        vuln.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vuln.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        vuln.target.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesSeverity = severityFilter === "all" || vuln.severity === severityFilter
      const matchesStatus = statusFilter === "all" || vuln.status === statusFilter

      return matchesSearch && matchesSeverity && matchesStatus
    })
  }, [searchTerm, severityFilter, statusFilter])

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-500 text-white"
      case "high":
        return "bg-orange-500 text-white"
      case "medium":
        return "bg-yellow-500 text-black"
      case "low":
        return "bg-blue-500 text-white"
      default:
        return "bg-gray-500 text-white"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
      case "resolved":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "open":
        return <AlertTriangle className="w-4 h-4" />
      case "in-progress":
        return <Clock className="w-4 h-4" />
      case "resolved":
        return <CheckCircle className="w-4 h-4" />
      default:
        return <Bug className="w-4 h-4" />
    }
  }

  const exportToPDF = () => {
    // Mock PDF export
    alert("Exporting to PDF... (This is a demo)")
  }

  const exportToCSV = () => {
    // Mock CSV export
    const csvContent = [
      ["ID", "Title", "Severity", "CVSS Score", "Target", "Status", "Discovered At"],
      ...filteredVulnerabilities.map((vuln) => [
        vuln.id,
        vuln.title,
        vuln.severity,
        vuln.cvssScore,
        vuln.target,
        vuln.status,
        new Date(vuln.discoveredAt).toLocaleDateString(),
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "vulnerability-report.csv"
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const severityCounts = {
    critical: mockVulnerabilities.filter((v) => v.severity === "critical").length,
    high: mockVulnerabilities.filter((v) => v.severity === "high").length,
    medium: mockVulnerabilities.filter((v) => v.severity === "medium").length,
    low: mockVulnerabilities.filter((v) => v.severity === "low").length,
  }

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Scan Results</h1>
            <p className="text-muted-foreground mt-1">
              Review and manage discovered vulnerabilities across your infrastructure
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={exportToCSV}>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline" onClick={exportToPDF}>
              <FileText className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
            <Button>
              <Zap className="w-4 h-4 mr-2" />
              New Scan
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Critical</p>
                  <p className="text-2xl font-bold text-red-500">{severityCounts.critical}</p>
                </div>
                <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-red-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">High</p>
                  <p className="text-2xl font-bold text-orange-500">{severityCounts.high}</p>
                </div>
                <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Medium</p>
                  <p className="text-2xl font-bold text-yellow-500">{severityCounts.medium}</p>
                </div>
                <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-yellow-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Low</p>
                  <p className="text-2xl font-bold text-blue-500">{severityCounts.low}</p>
                </div>
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Bug className="w-6 h-6 text-blue-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle>Vulnerability List</CardTitle>
            <CardDescription>Filter and search through discovered vulnerabilities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search vulnerabilities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Severities</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Vulnerability Table */}
            <div className="rounded-md border border-border/50">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vulnerability</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>CVSS Score</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Discovered</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVulnerabilities.map((vulnerability) => (
                    <TableRow key={vulnerability.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium text-foreground">{vulnerability.title}</p>
                          <p className="text-sm text-muted-foreground truncate max-w-xs">{vulnerability.description}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(vulnerability.severity)}>
                          {vulnerability.severity.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="font-mono text-sm">{vulnerability.cvssScore}</span>
                      </TableCell>
                      <TableCell>
                        <code className="text-sm bg-muted px-2 py-1 rounded">{vulnerability.target}</code>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={getStatusColor(vulnerability.status)}>
                          <div className="flex items-center gap-1">
                            {getStatusIcon(vulnerability.status)}
                            {vulnerability.status.replace("-", " ")}
                          </div>
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">
                          {new Date(vulnerability.discoveredAt).toLocaleDateString()}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="ghost" size="sm" onClick={() => setSelectedVulnerability(vulnerability)}>
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>Vulnerability Details</DialogTitle>
                              <DialogDescription>
                                Detailed information and remediation steps for {vulnerability.id}
                              </DialogDescription>
                            </DialogHeader>
                            {selectedVulnerability && <VulnerabilityDetail vulnerability={selectedVulnerability} />}
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredVulnerabilities.length === 0 && (
              <div className="text-center py-8">
                <Bug className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No vulnerabilities found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
