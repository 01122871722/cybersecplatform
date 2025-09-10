"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Globe, Plus, MoreHorizontal, Eye, Download, Trash2, AlertTriangle, CheckCircle, Clock } from "lucide-react"
import { ClientDashboardLayout } from "@/components/client-dashboard-layout"
import { ProtectedRoute } from "@/components/protected-route"

// Mock websites data
const mockWebsites = [
  {
    id: "1",
    name: "Company Website",
    url: "https://company.com",
    status: "active",
    lastScan: "2024-01-15T10:30:00Z",
    vulnerabilities: {
      critical: 0,
      high: 2,
      medium: 5,
      low: 8,
    },
    scanStatus: "completed",
  },
  {
    id: "2",
    name: "E-commerce Platform",
    url: "https://shop.company.com",
    status: "active",
    lastScan: "2024-01-14T15:20:00Z",
    vulnerabilities: {
      critical: 1,
      high: 3,
      medium: 7,
      low: 12,
    },
    scanStatus: "completed",
  },
  {
    id: "3",
    name: "API Gateway",
    url: "https://api.company.com",
    status: "scanning",
    lastScan: "2024-01-15T11:00:00Z",
    vulnerabilities: {
      critical: 0,
      high: 0,
      medium: 0,
      low: 0,
    },
    scanStatus: "scanning",
  },
]

export default function MyWebsitesPage() {
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [newWebsite, setNewWebsite] = useState({ name: "", url: "" })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
      case "scanning":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
      case "inactive":
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400"
    }
  }

  const getScanStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case "scanning":
        return <Clock className="w-4 h-4 text-blue-500" />
      case "failed":
        return <AlertTriangle className="w-4 h-4 text-red-500" />
      default:
        return <Globe className="w-4 h-4 text-gray-500" />
    }
  }

  const handleAddWebsite = () => {
    if (newWebsite.name && newWebsite.url) {
      alert(`Website "${newWebsite.name}" would be added for scanning`)
      setNewWebsite({ name: "", url: "" })
      setShowAddDialog(false)
    }
  }

  const handleDownloadReport = (website: (typeof mockWebsites)[0]) => {
    // Mock download functionality
    const blob = new Blob(
      [
        `Security Report for ${website.name}\n\nGenerated: ${new Date().toISOString()}\nURL: ${website.url}\n\nVulnerabilities Found:\n- Critical: ${website.vulnerabilities.critical}\n- High: ${website.vulnerabilities.high}\n- Medium: ${website.vulnerabilities.medium}\n- Low: ${website.vulnerabilities.low}`,
      ],
      { type: "text/plain" },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${website.name.replace(/\s+/g, "_")}_security_report.txt`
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
              <h1 className="text-3xl font-bold text-foreground">My Websites</h1>
              <p className="text-muted-foreground mt-1">
                Manage and monitor your websites for security vulnerabilities
              </p>
            </div>
            <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Website
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Website</DialogTitle>
                  <DialogDescription>Add a website to monitor for security vulnerabilities</DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Website Name</label>
                    <Input
                      placeholder="e.g., Company Website"
                      value={newWebsite.name}
                      onChange={(e) => setNewWebsite({ ...newWebsite, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Website URL</label>
                    <Input
                      placeholder="https://example.com"
                      value={newWebsite.url}
                      onChange={(e) => setNewWebsite({ ...newWebsite, url: e.target.value })}
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddWebsite}>Add Website</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Websites List */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Your Websites</CardTitle>
              <CardDescription>Monitor security status and download reports for your websites</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border border-border/50">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Website</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Scan</TableHead>
                      <TableHead>Vulnerabilities</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockWebsites.map((website) => (
                      <TableRow key={website.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Globe className="w-5 h-5 text-muted-foreground" />
                            <div>
                              <p className="font-medium text-foreground">{website.name}</p>
                              <p className="text-sm text-muted-foreground">{website.url}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className={getStatusColor(website.status)}>
                            <div className="flex items-center gap-1">
                              {getScanStatusIcon(website.scanStatus)}
                              {website.status.charAt(0).toUpperCase() + website.status.slice(1)}
                            </div>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm text-muted-foreground">
                            {new Date(website.lastScan).toLocaleDateString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              <span className="text-xs">{website.vulnerabilities.critical}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                              <span className="text-xs">{website.vulnerabilities.high}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                              <span className="text-xs">{website.vulnerabilities.medium}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                              <span className="text-xs">{website.vulnerabilities.low}</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" className="h-8 w-8 p-0">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="mr-2 h-4 w-4" />
                                View Details
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => handleDownloadReport(website)}
                                disabled={website.scanStatus !== "completed"}
                              >
                                <Download className="mr-2 h-4 w-4" />
                                Download Report
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Remove Website
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>
      </ClientDashboardLayout>
    </ProtectedRoute>
  )
}
