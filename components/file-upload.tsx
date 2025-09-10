"use client"

import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Upload, File, Download, Eye, Trash2, FileText, ImageIcon, Archive } from "lucide-react"
import { cn } from "@/lib/utils"

interface FileItem {
  id: string
  name: string
  size: number
  type: string
  uploadedAt: string
  uploadedBy: string
  status: "uploading" | "completed" | "error"
  progress?: number
}

interface FileUploadProps {
  onFilesChange?: (files: FileItem[]) => void
  maxFiles?: number
  maxFileSize?: number // in MB
  acceptedTypes?: string[]
  existingFiles?: FileItem[]
  allowDownload?: boolean
  allowDelete?: boolean
  className?: string
}

export function FileUpload({
  onFilesChange,
  maxFiles = 10,
  maxFileSize = 50,
  acceptedTypes = [".zip", ".rar", ".tar", ".gz", ".pdf", ".doc", ".docx", ".txt", ".php", ".js", ".html", ".css"],
  existingFiles = [],
  allowDownload = true,
  allowDelete = true,
  className,
}: FileUploadProps) {
  const [files, setFiles] = useState<FileItem[]>(existingFiles)
  const [isDragOver, setIsDragOver] = useState(false)

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const getFileIcon = (type: string) => {
    if (type.includes("image")) return <ImageIcon className="w-4 h-4" />
    if (type.includes("pdf")) return <FileText className="w-4 h-4" />
    if (type.includes("zip") || type.includes("rar") || type.includes("tar")) return <Archive className="w-4 h-4" />
    return <File className="w-4 h-4" />
  }

  const handleFileSelect = useCallback(
    (selectedFiles: FileList) => {
      const newFiles: FileItem[] = []

      Array.from(selectedFiles).forEach((file) => {
        if (files.length + newFiles.length >= maxFiles) {
          alert(`Maximum ${maxFiles} files allowed`)
          return
        }

        if (file.size > maxFileSize * 1024 * 1024) {
          alert(`File ${file.name} is too large. Maximum size is ${maxFileSize}MB`)
          return
        }

        const fileExtension = "." + file.name.split(".").pop()?.toLowerCase()
        if (!acceptedTypes.includes(fileExtension)) {
          alert(`File type ${fileExtension} is not allowed`)
          return
        }

        const fileItem: FileItem = {
          id: Math.random().toString(36).substr(2, 9),
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date().toISOString(),
          uploadedBy: "Current User",
          status: "uploading",
          progress: 0,
        }

        newFiles.push(fileItem)
      })

      if (newFiles.length > 0) {
        const updatedFiles = [...files, ...newFiles]
        setFiles(updatedFiles)
        onFilesChange?.(updatedFiles)

        // Simulate upload progress
        newFiles.forEach((file) => {
          simulateUpload(file.id)
        })
      }
    },
    [files, maxFiles, maxFileSize, acceptedTypes, onFilesChange],
  )

  const simulateUpload = (fileId: string) => {
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.random() * 30
      if (progress >= 100) {
        progress = 100
        clearInterval(interval)
        setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, status: "completed", progress: 100 } : f)))
      } else {
        setFiles((prev) => prev.map((f) => (f.id === fileId ? { ...f, progress } : f)))
      }
    }, 200)
  }

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setIsDragOver(false)
      const droppedFiles = e.dataTransfer.files
      if (droppedFiles.length > 0) {
        handleFileSelect(droppedFiles)
      }
    },
    [handleFileSelect],
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFileSelect(e.target.files)
    }
  }

  const handleDeleteFile = (fileId: string) => {
    const updatedFiles = files.filter((f) => f.id !== fileId)
    setFiles(updatedFiles)
    onFilesChange?.(updatedFiles)
  }

  const handleDownloadFile = (file: FileItem) => {
    alert(`Downloading ${file.name}`)
  }

  return (
    <div className={cn("space-y-4", className)}>
      {/* Upload Area */}
      <Card
        className={cn(
          "border-2 border-dashed transition-colors cursor-pointer",
          isDragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
        )}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <CardContent className="p-8">
          <div className="text-center">
            <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">Upload Files</h3>
            <p className="text-sm text-muted-foreground mb-4">Drag and drop files here, or click to select files</p>
            <input
              type="file"
              multiple
              accept={acceptedTypes.join(",")}
              onChange={handleFileInputChange}
              className="hidden"
              id="file-upload"
            />
            <Button asChild variant="outline">
              <label htmlFor="file-upload" className="cursor-pointer">
                Select Files
              </label>
            </Button>
            <div className="mt-4 text-xs text-muted-foreground">
              <p>
                Maximum {maxFiles} files, {maxFileSize}MB each
              </p>
              <p>Supported: {acceptedTypes.join(", ")}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h4 className="font-medium text-foreground mb-4">
              Files ({files.length}/{maxFiles})
            </h4>
            <div className="space-y-3">
              {files.map((file) => (
                <div key={file.id} className="flex items-center gap-3 p-3 border border-border rounded-lg">
                  <div className="flex-shrink-0">{getFileIcon(file.type)}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                      <Badge
                        variant={
                          file.status === "completed"
                            ? "default"
                            : file.status === "error"
                              ? "destructive"
                              : "secondary"
                        }
                      >
                        {file.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{formatFileSize(file.size)}</span>
                      <span>Uploaded by {file.uploadedBy}</span>
                      <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                    </div>
                    {file.status === "uploading" && file.progress !== undefined && (
                      <Progress value={file.progress} className="mt-2 h-1" />
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {allowDownload && file.status === "completed" && (
                      <Button size="sm" variant="ghost" onClick={() => handleDownloadFile(file)}>
                        <Download className="w-4 h-4" />
                      </Button>
                    )}
                    <Button size="sm" variant="ghost">
                      <Eye className="w-4 h-4" />
                    </Button>
                    {allowDelete && (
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
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
