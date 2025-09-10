"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Globe,
  Plus,
  Scan,
  Download,
  Upload,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertTriangle,
  FileText,
  ExternalLink,
} from "lucide-react"
import { ClientDashboardLayout } from "@/components/client-dashboard-layout"
import { ProtectedRoute } from "@/components/protected-route"

// Mock data for client websites
const mockWebsites = [
  {
    id: "1",
    url: "https://mycompany.com",
    name: "Main Website",
    lastScan: "2024-01-15T10:30:00Z",
    status: "completed",
    vulnerabilities: 3,
    severity: "medium",
  },
  {
    id: "2",
    url: "https://app.mycompany.com",
    name: "Web Application",
    lastScan: "2024-01-14T16:20:00Z",
    status: "completed",
    vulnerabilities: 8,
    severity: "high",
  },
  {
    id: "3",
    url: "https://api.mycompany.com",
    name: "API Endpoint",
    lastScan: "2024-01-15T09:15:00Z",
    status: "scanning",
    vulnerabilities: 0,
    severity: "unknown",
  },
]

// Mock data for security requests
const mockRequests = [
  {
    id: "1",
    title: "Fix SQL Injection Vulnerability",
    website: "https://app.mycompany.com",
    status: "in-progress",
    priority: "high",
    createdAt: "2024-01-10T14:30:00Z",
    assignedTo: "Security Team Alpha",
    description: "Critical SQL injection found in login form",
  },
  {
    id: "2",
    title: "Update SSL Certificate",
    website: "https://mycompany.com",
    status: "completed",
    priority: "medium",
    createdAt: "2024-01-05T09:00:00Z",
    assignedTo: "Security Team Beta",
    description: "SSL certificate expiring soon",
  },
  {
    id: "3",
    title: "XSS Vulnerability Patch",
    website: "https://app.mycompany.com",
    status: "pending",
    priority: "high",
    createdAt: "2024-01-12T11:15:00Z",
    assignedTo: "Unassigned",
    description: "Cross-site scripting vulnerability in user input fields",
  },
]

export default function ClientDashboardPage() {
  const [newWebsiteUrl, setNewWebsiteUrl] = useState("")
  const [newWebsiteName, setNewWebsiteName] = useState("")
  const [showAddWebsite, setShowAddWebsite] = useState(false)
  const [showNewRequest, setShowNewRequest] = useState(false)
  const [requestForm, setRequestForm] = useState({
    title: "",
    website: "",
    priority: "",
    description: "",
  })

  const handleAddWebsite = () => {
    if (newWebsiteUrl && newWebsiteName) {
      alert(`Website "${newWebsiteName}" (${newWebsiteUrl}) added successfully!`)
      setNewWebsiteUrl("")
      setNewWebsiteName("")
      setShowAddWebsite(false)
    }
  }

  const handleStartScan = (websiteId: string) => {
    alert(`Starting security scan for website ID: ${websiteId}`)
  }

  const handleDownloadReport = (websiteId: string) => {
    alert(`Downloading security report for website ID: ${websiteId}`)
  }

  const handleSubmitRequest = () => {
    if (requestForm.title && requestForm.website && requestForm.priority && requestForm.description) {
      alert("Security request submitted successfully!")
      setRequestForm({ title: "", website: "", priority: "", description: "" })
      setShowNewRequest(false)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Completed</Badge>
      case "scanning":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">Scanning</Badge>
      case "in-progress":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
            In Progress
          </Badge>
        )
      case "pending":
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">Pending</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "text-red-500"
      case "high":
        return "text-orange-500"
      case "medium":
        return "text-yellow-500"
      case "low":
        return "text-blue-500"
      default:
        return "text-gray-500"
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High</Badge>
      case "medium":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">Medium</Badge>
        )
      case "low":
        return <Badge variant="secondary">Low</Badge>
      default:
        return <Badge variant="outline">Unknown</Badge>
    }
  }

  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <ClientDashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">My Security Dashboard</h1>
              <p className="text-muted-foreground mt-1">Monitor your websites and manage security requests</p>
            </div>
            <div className="flex items-center gap-3">
              <Dialog open={showNewRequest} onOpenChange={setShowNewRequest}>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    New Request
                  </Button>
                </DialogTrigger>
              </Dialog>
              <Dialog open={showAddWebsite} onOpenChange={setShowAddWebsite}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Website
                  </Button>
                </DialogTrigger>
              </Dialog>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Websites Monitored</p>
                    <p className="text-2xl font-bold text-foreground">{mockWebsites.length}</p>
                  </div>
                  <Globe className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Requests</p>
                    <p className="text-2xl font-bold text-blue-500">
                      {mockRequests.filter((r) => r.status === "in-progress" || r.status === "pending").length}
                    </p>
                  </div>
                  <Clock className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Vulnerabilities Found</p>
                    <p className="text-2xl font-bold text-orange-500">
                      {mockWebsites.reduce((sum, site) => sum + site.vulnerabilities, 0)}
                    </p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-orange-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed Requests</p>
                    <p className="text-2xl font-bold text-green-500">
                      {mockRequests.filter((r) => r.status === "completed").length}
                    </p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Tabs */}
          <Tabs defaultValue="websites" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="websites">My Websites</TabsTrigger>
              <TabsTrigger value="requests">Security Requests</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>

            {/* Websites Tab */}
            <TabsContent value="websites" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Website Security Monitoring</CardTitle>
                  <CardDescription>Manage your websites and view their security status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Website</TableHead>
                          <TableHead>Last Scan</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Vulnerabilities</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockWebsites.map((website) => (
                          <TableRow key={website.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium text-foreground">{website.name}</p>
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <ExternalLink className="w-3 h-3" />
                                  {website.url}
                                </p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">
                                {new Date(website.lastScan).toLocaleDateString()}
                              </span>
                            </TableCell>
                            <TableCell>{getStatusBadge(website.status)}</TableCell>
                            <TableCell>
                              <span className={`font-medium ${getSeverityColor(website.severity)}`}>
                                {website.vulnerabilities} issues
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleStartScan(website.id)}
                                  disabled={website.status === "scanning"}
                                >
                                  <Scan className="w-4 h-4 mr-1" />
                                  {website.status === "scanning" ? "Scanning..." : "Scan"}
                                </Button>
                                {website.status === "completed" && (
                                  <Button size="sm" variant="ghost" onClick={() => handleDownloadReport(website.id)}>
                                    <Download className="w-4 h-4 mr-1" />
                                    Report
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Requests Tab */}
            <TabsContent value="requests" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Security Requests</CardTitle>
                  <CardDescription>Track your security fix requests and communicate with our team</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Request</TableHead>
                          <TableHead>Website</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Assigned To</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockRequests.map((request) => (
                          <TableRow key={request.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium text-foreground">{request.title}</p>
                                <p className="text-sm text-muted-foreground truncate max-w-xs">{request.description}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">{request.website}</span>
                            </TableCell>
                            <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                            <TableCell>{getStatusBadge(request.status)}</TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">{request.assignedTo}</span>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">
                                {new Date(request.createdAt).toLocaleDateString()}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button size="sm" variant="ghost">
                                  <MessageSquare className="w-4 h-4 mr-1" />
                                  Chat
                                </Button>
                                <Button size="sm" variant="ghost">
                                  <Upload className="w-4 h-4 mr-1" />
                                  Files
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Reports Tab */}
            <TabsContent value="reports" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Security Reports</CardTitle>
                  <CardDescription>Download and view detailed security reports for your websites</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockWebsites
                      .filter((w) => w.status === "completed")
                      .map((website) => (
                        <Card key={website.id} className="border-border/50">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className="font-medium text-foreground">{website.name}</h4>
                                <p className="text-sm text-muted-foreground">{website.url}</p>
                              </div>
                              <FileText className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <div className="space-y-2 mb-4">
                              <div className="flex justify-between text-sm">
                                <span>Scan Date:</span>
                                <span>{new Date(website.lastScan).toLocaleDateString()}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Issues Found:</span>
                                <span className={getSeverityColor(website.severity)}>{website.vulnerabilities}</span>
                              </div>
                            </div>
                            <Button size="sm" className="w-full" onClick={() => handleDownloadReport(website.id)}>
                              <Download className="w-4 h-4 mr-2" />
                              Download Report
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Add Website Dialog */}
          <Dialog open={showAddWebsite} onOpenChange={setShowAddWebsite}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Website</DialogTitle>
                <DialogDescription>
                  Add a website or web application to monitor for security vulnerabilities
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="website-name">Website Name</Label>
                  <Input
                    id="website-name"
                    placeholder="e.g., Main Website"
                    value={newWebsiteName}
                    onChange={(e) => setNewWebsiteName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website-url">Website URL</Label>
                  <Input
                    id="website-url"
                    placeholder="https://example.com"
                    value={newWebsiteUrl}
                    onChange={(e) => setNewWebsiteUrl(e.target.value)}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => setShowAddWebsite(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddWebsite}>Add Website</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          {/* New Request Dialog */}
          <Dialog open={showNewRequest} onOpenChange={setShowNewRequest}>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Submit Security Request</DialogTitle>
                <DialogDescription>
                  Request help from our security team to fix vulnerabilities in your websites
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="request-title">Request Title</Label>
                  <Input
                    id="request-title"
                    placeholder="e.g., Fix SQL Injection Vulnerability"
                    value={requestForm.title}
                    onChange={(e) => setRequestForm((prev) => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="request-website">Website</Label>
                    <Select onValueChange={(value) => setRequestForm((prev) => ({ ...prev, website: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select website" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockWebsites.map((website) => (
                          <SelectItem key={website.id} value={website.url}>
                            {website.name} ({website.url})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="request-priority">Priority</Label>
                    <Select onValueChange={(value) => setRequestForm((prev) => ({ ...prev, priority: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="request-description">Description</Label>
                  <Textarea
                    id="request-description"
                    placeholder="Describe the security issue and any relevant details..."
                    rows={4}
                    value={requestForm.description}
                    onChange={(e) => setRequestForm((prev) => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => setShowNewRequest(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleSubmitRequest}>Submit Request</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </ClientDashboardLayout>
    </ProtectedRoute>
  )
}
