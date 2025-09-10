"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/lib/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, MessageCircle, Clock, User, Shield } from "lucide-react"

interface Message {
  id: string
  requestId: string
  senderId: string
  senderName: string
  senderRole: "user" | "security-team" | "admin"
  content: string
  timestamp: string
  isRead: boolean
}

interface Conversation {
  requestId: string
  requestTitle: string
  clientName: string
  securityMember?: string
  lastMessage: string
  lastMessageTime: string
  unreadCount: number
  status: "pending" | "in-progress" | "completed"
}

export default function MessagesPage() {
  const { user } = useAuth()
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading conversations
    setTimeout(() => {
      const mockConversations: Conversation[] = [
        {
          requestId: "1",
          requestTitle: "E-commerce Website Security Review",
          clientName: "أحمد محمد",
          securityMember: user?.role === "security-team" ? undefined : "سارة أحمد",
          lastMessage: "تم رفع الملفات المطلوبة للمراجعة",
          lastMessageTime: "2024-01-15 14:30",
          unreadCount: 2,
          status: "in-progress",
        },
        {
          requestId: "2",
          requestTitle: "Mobile App Penetration Testing",
          clientName: "فاطمة علي",
          securityMember: user?.role === "security-team" ? undefined : "محمد حسن",
          lastMessage: "هل يمكن توضيح نوع قاعدة البيانات المستخدمة؟",
          lastMessageTime: "2024-01-14 16:45",
          unreadCount: 0,
          status: "pending",
        },
      ]
      setConversations(mockConversations)
      setLoading(false)
    }, 1000)
  }, [user?.role])

  useEffect(() => {
    if (selectedConversation) {
      // Simulate loading messages for selected conversation
      const mockMessages: Message[] = [
        {
          id: "1",
          requestId: selectedConversation,
          senderId: "client1",
          senderName: "أحمد محمد",
          senderRole: "user",
          content: "مرحباً، أحتاج مساعدة في مراجعة أمان موقعي الإلكتروني",
          timestamp: "2024-01-15 10:00",
          isRead: true,
        },
        {
          id: "2",
          requestId: selectedConversation,
          senderId: "security1",
          senderName: "سارة أحمد",
          senderRole: "security-team",
          content: "أهلاً وسهلاً، سأقوم بمراجعة طلبك. هل يمكنك رفع ملفات المشروع؟",
          timestamp: "2024-01-15 10:15",
          isRead: true,
        },
        {
          id: "3",
          requestId: selectedConversation,
          senderId: "client1",
          senderName: "أحمد محمد",
          senderRole: "user",
          content: "تم رفع الملفات المطلوبة للمراجعة",
          timestamp: "2024-01-15 14:30",
          isRead: false,
        },
      ]
      setMessages(mockMessages)
    }
  }, [selectedConversation])

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message: Message = {
      id: Date.now().toString(),
      requestId: selectedConversation,
      senderId: user?.id || "",
      senderName: user?.name || "",
      senderRole: user?.role || "user",
      content: newMessage,
      timestamp: new Date().toISOString(),
      isRead: false,
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Update conversation last message
    setConversations((prev) =>
      prev.map((conv) =>
        conv.requestId === selectedConversation
          ? { ...conv, lastMessage: newMessage, lastMessageTime: new Date().toLocaleString("ar-EG") }
          : conv,
      ),
    )
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500"
      case "in-progress":
        return "bg-blue-500"
      case "completed":
        return "bg-green-500"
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
      default:
        return status
    }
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
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">الرسائل والتواصل</h1>
        <p className="text-gray-600 dark:text-gray-400">
          {user?.role === "user" ? "تواصل مع فريق الأمان حول طلباتك" : "تواصل مع العملاء وقدم الدعم المطلوب"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              المحادثات
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {conversations.map((conversation) => (
                <div
                  key={conversation.requestId}
                  className={`p-4 cursor-pointer border-b hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${
                    selectedConversation === conversation.requestId ? "bg-blue-50 dark:bg-blue-900/20" : ""
                  }`}
                  onClick={() => setSelectedConversation(conversation.requestId)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-medium text-sm line-clamp-1">{conversation.requestTitle}</h3>
                    {conversation.unreadCount > 0 && (
                      <Badge variant="destructive" className="text-xs">
                        {conversation.unreadCount}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-xs">
                        {user?.role === "user" ? <Shield className="h-3 w-3" /> : <User className="h-3 w-3" />}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {user?.role === "user" ? conversation.securityMember : conversation.clientName}
                    </span>
                    <Badge className={`text-xs ${getStatusColor(conversation.status)}`}>
                      {getStatusText(conversation.status)}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2 mb-1">{conversation.lastMessage}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock className="h-3 w-3" />
                    {conversation.lastMessageTime}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2">
          {selectedConversation ? (
            <>
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">
                      {conversations.find((c) => c.requestId === selectedConversation)?.requestTitle}
                    </CardTitle>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      مع{" "}
                      {user?.role === "user"
                        ? conversations.find((c) => c.requestId === selectedConversation)?.securityMember
                        : conversations.find((c) => c.requestId === selectedConversation)?.clientName}
                    </p>
                  </div>
                  <Badge
                    className={`${getStatusColor(conversations.find((c) => c.requestId === selectedConversation)?.status || "")}`}
                  >
                    {getStatusText(conversations.find((c) => c.requestId === selectedConversation)?.status || "")}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="flex flex-col h-[400px]">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderRole === user?.role ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[70%] ${
                          message.senderRole === user?.role
                            ? "bg-blue-600 text-white"
                            : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                        } rounded-lg p-3`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium">{message.senderName}</span>
                          {message.senderRole === "security-team" && <Shield className="h-3 w-3" />}
                        </div>
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">{new Date(message.timestamp).toLocaleString("ar-EG")}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="border-t pt-4">
                  <div className="flex gap-2">
                    <Textarea
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="اكتب رسالتك هنا..."
                      className="flex-1 min-h-[60px] resize-none"
                      onKeyPress={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault()
                          handleSendMessage()
                        }
                      }}
                    />
                    <Button onClick={handleSendMessage} disabled={!newMessage.trim()} className="self-end">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </>
          ) : (
            <CardContent className="flex items-center justify-center h-full">
              <div className="text-center text-gray-500">
                <MessageCircle className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>اختر محادثة لبدء التواصل</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
