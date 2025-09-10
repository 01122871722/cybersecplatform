"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Search, Clock, User, Shield, FileText, MessageCircle, Calendar, Tag } from "lucide-react"

interface SecurityRequest {
  id: string
  title: string
  description: string
  clientId: string
  clientName: string
  assignedTo?: string
  assignedToName?: string
  status: "pending" | "in-progress" | "completed" | "cancelled"
  priority: "low" | "medium" | "high" | "critical"
  category: "vulnerability-scan" | "penetration-test" | "code-review" | "security-audit"
  createdAt: string
  updatedAt: string
  dueDate?: string
  websiteUrl?: string
  files: Array<{ name: string; size: string; uploadedAt: string }>
  messages: number
  progress: number
}

export default function RequestsPage() {
  const { user } = useAuth()
  const [requests, setRequests] = useState<SecurityRequest[]>([])
  const [filteredRequests, setFilteredRequests] = useState<SecurityRequest[]>([])
  const [selectedRequest, setSelectedRequest] = useState<SecurityRequest | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [loading, setLoading] = useState(true)
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false)
  const [newStatus, setNewStatus] = useState("")
  const [updateNotes, setUpdateNotes] = useState("")

  useEffect(() => {
    // Simulate loading requests
    setTimeout(() => {
      const mockRequests: SecurityRequest[] = [
        {
          id: "REQ-001",
          title: "فحص أمان موقع التجارة الإلكترونية",
          description: "أحتاج فحص شامل لموقع التجارة الإلكترونية الخاص بي للتأكد من عدم وجود ثغرات أمنية",
          clientId: "client1",
          clientName: "أحمد محمد",
          assignedTo: user?.role === "security-team" ? user.id : "security1",
          assignedToName: user?.role === "security-team" ? user.name : "سارة أحمد",
          status: "in-progress",
          priority: "high",
          category: "vulnerability-scan",
          createdAt: "2024-01-15T10:00:00Z",
          updatedAt: "2024-01-15T14:30:00Z",
          dueDate: "2024-01-20T23:59:59Z",
          websiteUrl: "https://mystore.com",
          files: [
            { name: "source-code.zip", size: "15.2 MB", uploadedAt: "2024-01-15T10:30:00Z" },
            { name: "database-schema.sql", size: "2.1 MB", uploadedAt: "2024-01-15T11:00:00Z" },
          ],
          messages: 5,
          progress: 65,
        },
        {
          id: "REQ-002",
          title: "اختبار اختراق تطبيق الجوال",
          description: "تطبيق جوال للخدمات المصرفية يحتاج اختبار اختراق شامل",
          clientId: "client2",
          clientName: "فاطمة علي",
          status: "pending",
          priority: "critical",
          category: "penetration-test",
          createdAt: "2024-01-14T16:45:00Z",
          updatedAt: "2024-01-14T16:45:00Z",
          dueDate: "2024-01-25T23:59:59Z",
          files: [{ name: "mobile-app.apk", size: "45.8 MB", uploadedAt: "2024-01-14T17:00:00Z" }],
          messages: 2,
          progress: 0,
        },
        {
          id: "REQ-003",
          title: "مراجعة كود نظام إدارة المحتوى",
          description: "مراجعة أمنية لكود نظام إدارة المحتوى المطور حديثاً",
          clientId: "client3",
          clientName: "محمد حسن",
          assignedTo: user?.role === "security-team" ? "security2" : "أحمد سالم",
          assignedToName: "أحمد سالم",
          status: "completed",
          priority: "medium",
          category: "code-review",
          createdAt: "2024-01-10T09:00:00Z",
          updatedAt: "2024-01-13T18:00:00Z",
          dueDate: "2024-01-18T23:59:59Z",
          websiteUrl: "https://cms.example.com",
          files: [
            { name: "cms-source.zip", size: "28.5 MB", uploadedAt: "2024-01-10T09:30:00Z" },
            { name: "security-report.pdf", size: "3.2 MB", uploadedAt: "2024-01-13T18:00:00Z" },
          ],
          messages: 12,
          progress: 100,
        },
      ]

      // Filter requests based on user role
      if (user?.role === "user") {
        setRequests(mockRequests.filter((req) => req.clientId === user.id))
      } else {
        setRequests(mockRequests)
      }
      setLoading(false)
    }, 1000)
  }, [user])

  useEffect(() => {
    let filtered = requests

    if (searchTerm) {
      filtered = filtered.filter(
        (req) =>
          req.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          req.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          req.id.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((req) => req.status === statusFilter)
    }

    if (priorityFilter !== "all") {
      filtered = filtered.filter((req) => req.priority === priorityFilter)
    }

    setFilteredRequests(filtered)
  }, [requests, searchTerm, statusFilter, priorityFilter])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500"
      case "in-progress":
        return "bg-blue-500"
      case "completed":
        return "bg-green-500"
      case "cancelled":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "low":
        return "bg-gray-500"
      case "medium":
        return "bg-yellow-500"
      case "high":
        return "bg-orange-500"
      case "critical":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending":
        return "في الانتظار"
      case "in-progress":
        return "قيد المعالجة"
      case "completed":
        return "مكتمل"
      case "cancelled":
        return "ملغي"
      default:
        return status
    }
  }

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case "low":
        return "منخفضة"
      case "medium":
        return "متوسطة"
      case "high":
        return "عالية"
      case "critical":
        return "حرجة"
      default:
        return priority
    }
  }

  const getCategoryText = (category: string) => {
    switch (category) {
      case "vulnerability-scan":
        return "فحص الثغرات"
      case "penetration-test":
        return "اختبار الاختراق"
      case "code-review":
        return "مراجعة الكود"
      case "security-audit":
        return "تدقيق أمني"
      default:
        return category
    }
  }

  const handleUpdateStatus = () => {
    if (!selectedRequest || !newStatus) return

    setRequests((prev) =>
      prev.map((req) =>
        req.id === selectedRequest.id
          ? {
              ...req,
              status: newStatus as any,
              updatedAt: new Date().toISOString(),
              progress: newStatus === "completed" ? 100 : newStatus === "in-progress" ? 50 : 0,
            }
          : req,
      ),
    )

    setUpdateDialogOpen(false)
    setNewStatus("")
    setUpdateNotes("")
    setSelectedRequest(null)
  }

  const handleAssignToMe = (requestId: string) => {
    if (user?.role !== "security-team") return

    setRequests((prev) =>
      prev.map((req) =>
        req.id === requestId
          ? {
              ...req,
              assignedTo: user.id,
              assignedToName: user.name,
              status: "in-progress",
              updatedAt: new Date().toISOString(),
            }
          : req,
      ),
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">إدارة الطلبات</h1>
        <p className="text-gray-600 dark:text-gray-400">
          {user?.role === "user" ? "تتبع حالة طلبات الأمان الخاصة بك" : "إدارة ومتابعة جميع طلبات الأمان"}
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="البحث في الطلبات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="فلترة بالحالة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الحالات</SelectItem>
                <SelectItem value="pending">في الانتظار</SelectItem>
                <SelectItem value="in-progress">قيد المعالجة</SelectItem>
                <SelectItem value="completed">مكتمل</SelectItem>
                <SelectItem value="cancelled">ملغي</SelectItem>
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="فلترة بالأولوية" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الأولويات</SelectItem>
                <SelectItem value="low">منخفضة</SelectItem>
                <SelectItem value="medium">متوسطة</SelectItem>
                <SelectItem value="high">عالية</SelectItem>
                <SelectItem value="critical">حرجة</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Requests Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredRequests.map((request) => (
          <Card key={request.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg line-clamp-2 mb-2">{request.title}</CardTitle>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={`text-xs ${getStatusColor(request.status)}`}>
                      {getStatusText(request.status)}
                    </Badge>
                    <Badge className={`text-xs ${getPriorityColor(request.priority)}`}>
                      {getPriorityText(request.priority)}
                    </Badge>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {request.id}
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3">{request.description}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-gray-400" />
                  <span>العميل: {request.clientName}</span>
                </div>

                {request.assignedToName && (
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-gray-400" />
                    <span>المسؤول: {request.assignedToName}</span>
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm">
                  <Tag className="h-4 w-4 text-gray-400" />
                  <span>{getCategoryText(request.category)}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  <span>تاريخ الإنشاء: {new Date(request.createdAt).toLocaleDateString("ar-EG")}</span>
                </div>

                {request.dueDate && (
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>موعد التسليم: {new Date(request.dueDate).toLocaleDateString("ar-EG")}</span>
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              {request.status === "in-progress" && (
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>التقدم</span>
                    <span>{request.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${request.progress}%` }}
                    ></div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <FileText className="h-4 w-4" />
                    <span>{request.files.length}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{request.messages}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  {user?.role === "security-team" && request.status === "pending" && !request.assignedTo && (
                    <Button size="sm" variant="outline" onClick={() => handleAssignToMe(request.id)}>
                      تولي المهمة
                    </Button>
                  )}

                  {user?.role === "security-team" && request.assignedTo === user?.id && (
                    <Dialog open={updateDialogOpen} onOpenChange={setUpdateDialogOpen}>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedRequest(request)
                            setNewStatus(request.status)
                          }}
                        >
                          تحديث
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>تحديث حالة الطلب</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium">الحالة الجديدة</label>
                            <Select value={newStatus} onValueChange={setNewStatus}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">في الانتظار</SelectItem>
                                <SelectItem value="in-progress">قيد المعالجة</SelectItem>
                                <SelectItem value="completed">مكتمل</SelectItem>
                                <SelectItem value="cancelled">ملغي</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <label className="text-sm font-medium">ملاحظات التحديث</label>
                            <Textarea
                              value={updateNotes}
                              onChange={(e) => setUpdateNotes(e.target.value)}
                              placeholder="أضف ملاحظات حول التحديث..."
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button onClick={handleUpdateStatus}>حفظ التحديث</Button>
                            <Button variant="outline" onClick={() => setUpdateDialogOpen(false)}>
                              إلغاء
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  )}

                  <Button size="sm" variant="outline">
                    عرض التفاصيل
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredRequests.length === 0 && (
        <Card>
          <CardContent className="flex items-center justify-center py-12">
            <div className="text-center text-gray-500">
              <FileText className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>لا توجد طلبات تطابق معايير البحث</p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
