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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Upload, Download, File, Search, Archive, FileText, ImageIcon, Eye, Send, CheckCircle } from "lucide-react"
import { SecurityDashboardLayout } from "@/components/security-dashboard-layout"
import { ProtectedRoute } from "@/components/protected-route"
import { FileUpload } from "@/components/file-upload"

// Mock data for security team file management
const mockClientFiles = [
  {
    id: "1",
    name: "website-source-code.zip",
    size: 15728640,
    type: "application/zip",
    uploadedAt: "2024-01-15T10:30:00Z",
    requestId: "REQ-001",
    clientName: "John Doe",
    clientCompany: "TechCorp Inc.",
    status: "pending-review",
    category: "source-code",
  },
  {
    id: "2",
    name: "database-schema.sql",
    size: 2048576,
    type: "application/sql",
    uploadedAt: "2024-01-14T16:20:00Z",
    requestId: "REQ-001",
    clientName: "John Doe",
    clientCompany: "TechCorp Inc.",
    status: "reviewed",
    category: "database",
  },
  {
    id: "3",
    name: "user-profile-component.js",
    size: 32768,
    type: "application/javascript",
    uploadedAt: "2024-01-12T14:20:00Z",
    requestId: "REQ-002",
    clientName: "Sarah Wilson",
    clientCompany: "StartupIO",
    status: "fixed",
    category: "source-code",
  },
]

export default function SecurityFilesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState("")

  const filteredFiles = mockClientFiles.filter((file) => {
    const matchesSearch =
      file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      file.requestId.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || file.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (type: string) => {
    if (type.includes("image")) return <ImageIcon className="w-4 h-4 text-blue-500" />
    if (type.includes("pdf")) return <FileText className="w-4 h-4 text-red-500" />
    if (type.includes("zip") || type.includes("rar")) return <Archive className="w-4 h-4 text-yellow-500" />
    return <File className="w-4 h-4 text-gray-500" />
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending-review":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
            Pending Review
          </Badge>
        )
      case "reviewed":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">Reviewed</Badge>
      case "fixed":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Fixed</Badge>
      case "sent":
        return <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">Sent</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const handleDownloadFile = (fileId: string) => {
    alert(`Downloading client file ID: ${fileId}`)
  }

  const handleMarkAsReviewed = (fileId: string) => {
    alert(`Marking file ID: ${fileId} as reviewed`)
  }

  const handleUploadFixedFiles = (requestId: string) => {
    setSelectedRequest(requestId)
    setShowUploadDialog(true)
  }

  const fileStats = {
    total: mockClientFiles.length,
    pendingReview: mockClientFiles.filter((f) => f.status === "pending-review").length,
    reviewed: mockClientFiles.filter((f) => f.status === "reviewed").length,
    fixed: mockClientFiles.filter((f) => f.status === "fixed").length,
  }

  return (
    <ProtectedRoute allowedRoles={["security-team"]}>
      <SecurityDashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">File Management</h1>
              <p className="text-muted-foreground mt-1">Review client files and upload fixed versions</p>
            </div>
            <div className="flex items-center gap-3">
              <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Fixed Files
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
                    <p className="text-sm font-medium text-muted-foreground">Total Files</p>
                    <p className="text-2xl font-bold text-foreground">{fileStats.total}</p>
                  </div>
                  <File className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Review</p>
                    <p className="text-2xl font-bold text-yellow-500">{fileStats.pendingReview}</p>
                  </div>
                  <Eye className="w-8 h-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Reviewed</p>
                    <p className="text-2xl font-bold text-blue-500">{fileStats.reviewed}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Fixed & Sent</p>
                    <p className="text-2xl font-bold text-green-500">{fileStats.fixed}</p>
                  </div>
                  <Send className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="client-files" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="client-files">Client Files</TabsTrigger>
              <TabsTrigger value="pending-review">Pending Review</TabsTrigger>
              <TabsTrigger value="upload-fixes">Upload Fixes</TabsTrigger>
            </TabsList>

            {/* Client Files Tab */}
            <TabsContent value="client-files" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Client Uploaded Files</CardTitle>
                  <CardDescription>Review and manage files uploaded by clients</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Filters */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search files, clients, or requests..."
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
                        <SelectItem value="pending-review">Pending Review</SelectItem>
                        <SelectItem value="reviewed">Reviewed</SelectItem>
                        <SelectItem value="fixed">Fixed</SelectItem>
                        <SelectItem value="sent">Sent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Files Table */}
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>File</TableHead>
                          <TableHead>Client</TableHead>
                          <TableHead>Request</TableHead>
                          <TableHead>Size</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Uploaded</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredFiles.map((file) => (
                          <TableRow key={file.id}>
                            <TableCell>
                              <div className="flex items-center gap-3">
                                {getFileIcon(file.type)}
                                <div>
                                  <p className="font-medium text-foreground">{file.name}</p>
                                  <p className="text-sm text-muted-foreground">{file.type}</p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div>
                                <p className="font-medium text-foreground">{file.clientName}</p>
                                <p className="text-sm text-muted-foreground">{file.clientCompany}</p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="font-medium text-foreground">{file.requestId}</span>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">{formatFileSize(file.size)}</span>
                            </TableCell>
                            <TableCell>{getStatusBadge(file.status)}</TableCell>
                            <TableCell>
                              <span className="text-sm text-muted-foreground">
                                {new Date(file.uploadedAt).toLocaleDateString()}
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Button size="sm" variant="outline" onClick={() => handleDownloadFile(file.id)}>
                                  <Download className="w-4 h-4 mr-1" />
                                  Download
                                </Button>
                                {file.status === "pending-review" && (
                                  <Button size="sm" onClick={() => handleMarkAsReviewed(file.id)}>
                                    <Eye className="w-4 h-4 mr-1" />
                                    Mark Reviewed
                                  </Button>
                                )}
                                {file.status === "reviewed" && (
                                  <Button size="sm" onClick={() => handleUploadFixedFiles(file.requestId)}>
                                    <Upload className="w-4 h-4 mr-1" />
                                    Upload Fix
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

            {/* Pending Review Tab */}
            <TabsContent value="pending-review" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Files Pending Review</CardTitle>
                  <CardDescription>Files that need your immediate attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockClientFiles
                      .filter((f) => f.status === "pending-review")
                      .map((file) => (
                        <Card key={file.id} className="border-border/50 border-yellow-200 dark:border-yellow-800">
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-2">
                                {getFileIcon(file.type)}
                                <div className="min-w-0 flex-1">
                                  <h4 className="font-medium text-foreground truncate">{file.name}</h4>
                                  <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
                                </div>
                              </div>
                              {getStatusBadge(file.status)}
                            </div>
                            <div className="space-y-2 mb-4">
                              <div className="flex justify-between text-sm">
                                <span>Client:</span>
                                <span className="font-medium">{file.clientName}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Request:</span>
                                <span className="font-medium">{file.requestId}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Uploaded:</span>
                                <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                className="flex-1 bg-transparent"
                                onClick={() => handleDownloadFile(file.id)}
                              >
                                <Download className="w-4 h-4 mr-1" />
                                Download
                              </Button>
                              <Button size="sm" onClick={() => handleMarkAsReviewed(file.id)}>
                                <CheckCircle className="w-4 h-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Upload Fixes Tab */}
            <TabsContent value="upload-fixes" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Upload Fixed Files</CardTitle>
                  <CardDescription>Upload fixed files to send back to clients</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Select Request</label>
                      <Select value={selectedRequest} onValueChange={setSelectedRequest}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a request to upload fixes for" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="REQ-001">REQ-001 - Fix SQL Injection (John Doe)</SelectItem>
                          <SelectItem value="REQ-002">REQ-002 - XSS Vulnerability (Sarah Wilson)</SelectItem>
                          <SelectItem value="REQ-003">REQ-003 - CSRF Protection (Mike Johnson)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <FileUpload
                      maxFiles={10}
                      maxFileSize={100}
                      acceptedTypes={[".zip", ".rar", ".tar", ".gz", ".php", ".js", ".html", ".css", ".sql", ".pdf"]}
                      onFilesChange={(files) => console.log("Fixed files:", files)}
                    />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Upload Dialog */}
          <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
            <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Upload Fixed Files</DialogTitle>
                <DialogDescription>Upload the fixed files to send back to the client</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Request: {selectedRequest}</label>
                  <p className="text-sm text-muted-foreground">
                    Upload the fixed files for this security request. The client will be notified when the files are
                    ready for download.
                  </p>
                </div>
                <FileUpload
                  maxFiles={10}
                  maxFileSize={100}
                  acceptedTypes={[".zip", ".rar", ".tar", ".gz", ".php", ".js", ".html", ".css", ".sql", ".pdf"]}
                  onFilesChange={(files) => console.log("Fixed files:", files)}
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </SecurityDashboardLayout>
    </ProtectedRoute>
  )
}
