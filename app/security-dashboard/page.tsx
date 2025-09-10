"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Clock,
  CheckCircle,
  AlertTriangle,
  MessageSquare,
  Download,
  Upload,
  FileText,
  User,
  Calendar,
  Search,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react"
import { SecurityDashboardLayout } from "@/components/security-dashboard-layout"
import { ProtectedRoute } from "@/components/protected-route"

// Mock data for security requests
const mockRequests = [
  {
    id: "REQ-001",
    title: "Fix SQL Injection Vulnerability",
    client: {
      name: "John Doe",
      email: "john@company.com",
      company: "TechCorp Inc.",
    },
    website: "https://app.techcorp.com",
    priority: "high",
    status: "pending",
    createdAt: "2024-01-15T10:30:00Z",
    assignedTo: null,
    description: "Critical SQL injection found in login form that allows unauthorized access to user data.",
    files: ["login-form.php", "database-config.sql"],
    lastActivity: "2024-01-15T10:30:00Z",
  },
  {
    id: "REQ-002",
    title: "XSS Vulnerability Patch",
    client: {
      name: "Sarah Wilson",
      email: "sarah@startup.io",
      company: "StartupIO",
    },
    website: "https://startup.io",
    priority: "high",
    status: "in-progress",
    createdAt: "2024-01-12T14:20:00Z",
    assignedTo: "security@cyberguard.com",
    description: "Cross-site scripting vulnerability in user input fields allowing malicious script execution.",
    files: ["user-profile.js", "comments-section.html"],
    lastActivity: "2024-01-14T16:45:00Z",
  },
  {
    id: "REQ-003",
    title: "Update SSL Certificate",
    client: {
      name: "Mike Johnson",
      email: "mike@enterprise.com",
      company: "Enterprise Solutions",
    },
    website: "https://enterprise.com",
    priority: "medium",
    status: "completed",
    createdAt: "2024-01-08T09:15:00Z",
    assignedTo: "security@cyberguard.com",
    description: "SSL certificate expiring soon, need to update with new certificate and configure proper redirects.",
    files: ["ssl-cert.pem", "nginx-config.conf"],
    lastActivity: "2024-01-10T11:30:00Z",
  },
  {
    id: "REQ-004",
    title: "CSRF Protection Implementation",
    client: {
      name: "Emily Chen",
      email: "emily@webstore.com",
      company: "WebStore Ltd",
    },
    website: "https://webstore.com",
    priority: "medium",
    status: "pending",
    createdAt: "2024-01-14T16:00:00Z",
    assignedTo: null,
    description: "Need to implement CSRF protection for all forms to prevent cross-site request forgery attacks.",
    files: ["checkout-form.php", "user-settings.php"],
    lastActivity: "2024-01-14T16:00:00Z",
  },
]

export default function SecurityDashboardPage() {
  const [selectedRequest, setSelectedRequest] = useState<(typeof mockRequests)[0] | null>(null)
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [showRequestDetails, setShowRequestDetails] = useState(false)

  const filteredRequests = mockRequests.filter((request) => {
    const matchesSearch =
      request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.client.company.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || request.status === statusFilter
    const matchesPriority = priorityFilter === "all" || request.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })

  const handleAssignRequest = (requestId: string) => {
    alert(`Assigning request ${requestId} to yourself`)
  }

  const handleUpdateStatus = (requestId: string, newStatus: string) => {
    alert(`Updating request ${requestId} status to: ${newStatus}`)
  }

  const handleDownloadFiles = (requestId: string) => {
    alert(`Downloading project files for request ${requestId}`)
  }

  const handleUploadFixedFiles = (requestId: string) => {
    alert(`Uploading fixed files for request ${requestId}`)
  }

  const handleOpenChat = (request: (typeof mockRequests)[0]) => {
    setSelectedRequest(request)
    alert(`Opening chat with ${request.client.name}`)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Completed</Badge>
      case "in-progress":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">In Progress</Badge>
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">Pending</Badge>
        )
      case "on-hold":
        return <Badge className="bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400">On Hold</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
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

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "in-progress":
        return <Play className="w-4 h-4 text-blue-500" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />
      case "on-hold":
        return <Pause className="w-4 h-4 text-gray-500" />
      default:
        return <AlertTriangle className="w-4 h-4 text-gray-500" />
    }
  }

  const requestStats = {
    total: mockRequests.length,
    pending: mockRequests.filter((r) => r.status === "pending").length,
    inProgress: mockRequests.filter((r) => r.status === "in-progress").length,
    completed: mockRequests.filter((r) => r.status === "completed").length,
  }

  return (
    <ProtectedRoute allowedRoles={["security-team"]}>
      <SecurityDashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Security Operations</h1>
              <p className="text-muted-foreground mt-1">Manage client security requests and vulnerability fixes</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
              <Button>
                <RotateCcw className="w-4 h-4 mr-2" />
                Refresh Queue
              </Button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Requests</p>
                    <p className="text-2xl font-bold text-foreground">{requestStats.total}</p>
                  </div>
                  <FileText className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending</p>
                    <p className="text-2xl font-bold text-yellow-500">{requestStats.pending}</p>
                  </div>
                  <Clock className="w-8 h-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                    <p className="text-2xl font-bold text-blue-500">{requestStats.inProgress}</p>
                  </div>
                  <Play className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Completed</p>
                    <p className="text-2xl font-bold text-green-500">{requestStats.completed}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="requests" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="requests">Active Requests</TabsTrigger>
              <TabsTrigger value="assigned">My Assignments</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            {/* Active Requests Tab */}
            <TabsContent value="requests" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Security Request Queue</CardTitle>
                  <CardDescription>Manage incoming security requests from clients</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Filters */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search requests..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Filter by status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="in-progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="on-hold">On Hold</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Filter by priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Priorities</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Requests Table */}
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Request</TableHead>
                          <TableHead>Client</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Created</TableHead>
                          <TableHead>Last Activity</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredRequests.map((request) => (
                          <TableRow key={request.id}>
                            <TableCell>
                              <div>
                                <div className="flex items-center gap-2">
                                  {getStatusIcon(request.status)}
                                  <p className="font-medium text-foreground">{request.title}</p>
                                </div>
                                <p className="text-sm text-muted-foreground mt-1">{request.id}</p>
                                <p className="text-sm text-muted-foreground truncate max-w-xs">{request.description}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <p className="font-medium text-foreground">{request.client.name}</p>
                                <p className="text-sm text-muted-foreground">{request.client.company}</p>
                                <p className="text-sm text-muted-foreground">{request.client.email}</p>
                              </div>
                            </TableCell>
                            <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                            <TableCell>{getStatusBadge(request.status)}</TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">
                                {new Date(request.createdAt).toLocaleDateString()}
                              </span>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">
                                {new Date(request.lastActivity).toLocaleDateString()}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                {request.status === "pending" && (
                                  <Button size="sm" onClick={() => handleAssignRequest(request.id)}>
                                    Assign to Me
                                  </Button>
                                )}
                                {request.status !== "pending" && (
                                  <>
                                    <Button size="sm" variant="outline" onClick={() => handleOpenChat(request)}>
                                      <MessageSquare className="w-4 h-4 mr-1" />
                                      Chat
                                    </Button>
                                    <Button size="sm" variant="ghost" onClick={() => handleDownloadFiles(request.id)}>
                                      <Download className="w-4 h-4 mr-1" />
                                      Files
                                    </Button>
                                  </>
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

            {/* My Assignments Tab */}
            <TabsContent value="assigned" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>My Active Assignments</CardTitle>
                  <CardDescription>Requests currently assigned to you</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockRequests
                      .filter((r) => r.assignedTo === "security@cyberguard.com" && r.status !== "completed")
                      .map((request) => (
                        <Card key={request.id} className="border-border/50">
                          <CardContent className="p-6">
                            <div className="flex items-start justify-between mb-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <h3 className="font-semibold text-foreground">{request.title}</h3>
                                  {getPriorityBadge(request.priority)}
                                  {getStatusBadge(request.status)}
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">{request.description}</p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <User className="w-4 h-4" />
                                    {request.client.name} ({request.client.company})
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Calendar className="w-4 h-4" />
                                    {new Date(request.createdAt).toLocaleDateString()}
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <Select
                                defaultValue={request.status}
                                onValueChange={(value) => handleUpdateStatus(request.id, value)}
                              >
                                <SelectTrigger className="w-48">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="pending">Pending</SelectItem>
                                  <SelectItem value="in-progress">In Progress</SelectItem>
                                  <SelectItem value="on-hold">On Hold</SelectItem>
                                  <SelectItem value="completed">Completed</SelectItem>
                                </SelectContent>
                              </Select>
                              <Button variant="outline" onClick={() => handleOpenChat(request)}>
                                <MessageSquare className="w-4 h-4 mr-2" />
                                Chat with Client
                              </Button>
                              <Button variant="outline" onClick={() => handleDownloadFiles(request.id)}>
                                <Download className="w-4 h-4 mr-2" />
                                Download Files
                              </Button>
                              <Button onClick={() => handleUploadFixedFiles(request.id)}>
                                <Upload className="w-4 h-4 mr-2" />
                                Upload Fix
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Completed Tab */}
            <TabsContent value="completed" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Completed Requests</CardTitle>
                  <CardDescription>Successfully resolved security requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Request</TableHead>
                          <TableHead>Client</TableHead>
                          <TableHead>Priority</TableHead>
                          <TableHead>Completed Date</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {mockRequests
                          .filter((r) => r.status === "completed")
                          .map((request) => (
                            <TableRow key={request.id}>
                              <TableCell>
                                <div>
                                  <p className="font-medium text-foreground">{request.title}</p>
                                  <p className="text-sm text-muted-foreground">{request.id}</p>
                                </div>
                              </TableCell>
                              <TableCell>
                                <div>
                                  <p className="font-medium text-foreground">{request.client.name}</p>
                                  <p className="text-sm text-muted-foreground">{request.client.company}</p>
                                </div>
                              </TableCell>
                              <TableCell>{getPriorityBadge(request.priority)}</TableCell>
                              <TableCell>
                                <span className="text-sm text-muted-foreground">
                                  {new Date(request.lastActivity).toLocaleDateString()}
                                </span>
                              </TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <Button size="sm" variant="outline" onClick={() => handleOpenChat(request)}>
                                    <MessageSquare className="w-4 h-4 mr-1" />
                                    View Chat
                                  </Button>
                                  <Button size="sm" variant="ghost" onClick={() => handleDownloadFiles(request.id)}>
                                    <Download className="w-4 h-4 mr-1" />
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
          </Tabs>
        </div>
      </SecurityDashboardLayout>
    </ProtectedRoute>
  )
}
