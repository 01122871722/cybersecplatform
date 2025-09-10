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
import { Upload, Download, File, Folder, Search, Archive, FileText, ImageIcon, Trash2, Eye } from "lucide-react"
import { ClientDashboardLayout } from "@/components/client-dashboard-layout"
import { ProtectedRoute } from "@/components/protected-route"
import { FileUpload } from "@/components/file-upload"

// Mock data for client files
const mockFiles = [
  {
    id: "1",
    name: "website-source-code.zip",
    size: 15728640, // 15MB
    type: "application/zip",
    uploadedAt: "2024-01-15T10:30:00Z",
    requestId: "REQ-001",
    requestTitle: "Fix SQL Injection Vulnerability",
    category: "source-code",
    status: "uploaded",
  },
  {
    id: "2",
    name: "database-schema.sql",
    size: 2048576, // 2MB
    type: "application/sql",
    uploadedAt: "2024-01-14T16:20:00Z",
    requestId: "REQ-001",
    requestTitle: "Fix SQL Injection Vulnerability",
    category: "database",
    status: "uploaded",
  },
  {
    id: "3",
    name: "vulnerability-report.pdf",
    size: 5242880, // 5MB
    type: "application/pdf",
    uploadedAt: "2024-01-12T14:20:00Z",
    requestId: "REQ-002",
    requestTitle: "XSS Vulnerability Patch",
    category: "report",
    status: "downloaded",
  },
  {
    id: "4",
    name: "fixed-login-form.php",
    size: 8192, // 8KB
    type: "application/php",
    uploadedAt: "2024-01-10T11:30:00Z",
    requestId: "REQ-001",
    requestTitle: "Fix SQL Injection Vulnerability",
    category: "fixed-files",
    status: "received",
  },
]

export default function ClientFilesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState("")

  const filteredFiles = mockFiles.filter((file) => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === "all" || file.category === categoryFilter
    return matchesSearch && matchesCategory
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
      case "uploaded":
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400">Uploaded</Badge>
      case "downloaded":
        return (
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Downloaded</Badge>
        )
      case "received":
        return (
          <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400">Received</Badge>
        )
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "source-code":
        return <Badge variant="outline">Source Code</Badge>
      case "database":
        return <Badge variant="outline">Database</Badge>
      case "report":
        return <Badge variant="outline">Report</Badge>
      case "fixed-files":
        return <Badge variant="outline">Fixed Files</Badge>
      default:
        return <Badge variant="outline">Other</Badge>
    }
  }

  const handleDownloadFile = (fileId: string) => {
    alert(`Downloading file ID: ${fileId}`)
  }

  const handleDeleteFile = (fileId: string) => {
    if (confirm("Are you sure you want to delete this file?")) {
      alert(`Deleting file ID: ${fileId}`)
    }
  }

  const handleViewFile = (fileId: string) => {
    alert(`Viewing file ID: ${fileId}`)
  }

  const fileStats = {
    total: mockFiles.length,
    uploaded: mockFiles.filter((f) => f.status === "uploaded").length,
    received: mockFiles.filter((f) => f.status === "received").length,
    totalSize: mockFiles.reduce((sum, file) => sum + file.size, 0),
  }

  return (
    <ProtectedRoute allowedRoles={["user"]}>
      <ClientDashboardLayout>
        <div className="space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground">File Manager</h1>
              <p className="text-muted-foreground mt-1">Manage your project files and downloads</p>
            </div>
            <div className="flex items-center gap-3">
              <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Files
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
                    <p className="text-sm font-medium text-muted-foreground">Uploaded</p>
                    <p className="text-2xl font-bold text-blue-500">{fileStats.uploaded}</p>
                  </div>
                  <Upload className="w-8 h-8 text-blue-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Received</p>
                    <p className="text-2xl font-bold text-purple-500">{fileStats.received}</p>
                  </div>
                  <Download className="w-8 h-8 text-purple-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Size</p>
                    <p className="text-2xl font-bold text-green-500">{formatFileSize(fileStats.totalSize)}</p>
                  </div>
                  <Folder className="w-8 h-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <Tabs defaultValue="all-files" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all-files">All Files</TabsTrigger>
              <TabsTrigger value="uploaded">My Uploads</TabsTrigger>
              <TabsTrigger value="received">Received Files</TabsTrigger>
              <TabsTrigger value="upload">Upload New</TabsTrigger>
            </TabsList>

            {/* All Files Tab */}
            <TabsContent value="all-files" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>All Files</CardTitle>
                  <CardDescription>View and manage all your project files</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Filters */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search files..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Filter by category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Categories</SelectItem>
                        <SelectItem value="source-code">Source Code</SelectItem>
                        <SelectItem value="database">Database</SelectItem>
                        <SelectItem value="report">Reports</SelectItem>
                        <SelectItem value="fixed-files">Fixed Files</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Files Table */}
                  <div className="rounded-md border border-border/50">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>File</TableHead>
                          <TableHead>Request</TableHead>
                          <TableHead>Category</TableHead>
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
                                <p className="font-medium text-foreground">{file.requestId}</p>
                                <p className="text-sm text-muted-foreground truncate max-w-xs">{file.requestTitle}</p>
                              </div>
                            </TableCell>
                            <TableCell>{getCategoryBadge(file.category)}</TableCell>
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
                                <Button size="sm" variant="ghost" onClick={() => handleViewFile(file.id)}>
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => handleDownloadFile(file.id)}>
                                  <Download className="w-4 h-4" />
                                </Button>
                                {file.category !== "fixed-files" && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => handleDeleteFile(file.id)}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="w-4 h-4" />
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

            {/* Uploaded Files Tab */}
            <TabsContent value="uploaded" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>My Uploaded Files</CardTitle>
                  <CardDescription>Files you have uploaded to security requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockFiles
                      .filter((f) => f.status === "uploaded")
                      .map((file) => (
                        <Card key={file.id} className="border-border/50">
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
                                onClick={() => handleViewFile(file.id)}
                              >
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => handleDownloadFile(file.id)}>
                                <Download className="w-4 h-4" />
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Received Files Tab */}
            <TabsContent value="received" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Received Files</CardTitle>
                  <CardDescription>Fixed files and reports from the security team</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {mockFiles
                      .filter((f) => f.status === "received")
                      .map((file) => (
                        <Card key={file.id} className="border-border/50 border-purple-200 dark:border-purple-800">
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
                                <span>Request:</span>
                                <span className="font-medium">{file.requestId}</span>
                              </div>
                              <div className="flex justify-between text-sm">
                                <span>Received:</span>
                                <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <Button size="sm" className="w-full" onClick={() => handleDownloadFile(file.id)}>
                              <Download className="w-4 h-4 mr-2" />
                              Download Fixed Files
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Upload Tab */}
            <TabsContent value="upload" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Upload New Files</CardTitle>
                  <CardDescription>Upload project files for security analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Select Request</label>
                      <Select value={selectedRequest} onValueChange={setSelectedRequest}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a security request" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="REQ-001">REQ-001 - Fix SQL Injection Vulnerability</SelectItem>
                          <SelectItem value="REQ-002">REQ-002 - XSS Vulnerability Patch</SelectItem>
                          <SelectItem value="REQ-003">REQ-003 - CSRF Protection Implementation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <FileUpload
                      maxFiles={5}
                      maxFileSize={100}
                      acceptedTypes={[".zip", ".rar", ".tar", ".gz", ".php", ".js", ".html", ".css", ".sql", ".pdf"]}
                      onFilesChange={(files) => console.log("Files changed:", files)}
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
                <DialogTitle>Upload Files</DialogTitle>
                <DialogDescription>Upload project files for security analysis and review</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Request</label>
                  <Select value={selectedRequest} onValueChange={setSelectedRequest}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a security request" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="REQ-001">REQ-001 - Fix SQL Injection Vulnerability</SelectItem>
                      <SelectItem value="REQ-002">REQ-002 - XSS Vulnerability Patch</SelectItem>
                      <SelectItem value="REQ-003">REQ-003 - CSRF Protection Implementation</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <FileUpload
                  maxFiles={10}
                  maxFileSize={100}
                  acceptedTypes={[".zip", ".rar", ".tar", ".gz", ".php", ".js", ".html", ".css", ".sql", ".pdf"]}
                  onFilesChange={(files) => console.log("Files changed:", files)}
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </ClientDashboardLayout>
    </ProtectedRoute>
  )
}
