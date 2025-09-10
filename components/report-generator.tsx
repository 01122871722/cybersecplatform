"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, FileText, Settings, Target } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"

interface ReportGeneratorProps {
  onClose: () => void
}

export function ReportGenerator({ onClose }: ReportGeneratorProps) {
  const [reportData, setReportData] = useState({
    title: "",
    type: "",
    format: "pdf",
    description: "",
    includeExecutiveSummary: true,
    includeTechnicalDetails: true,
    includeRecommendations: true,
    includeCharts: true,
    targets: [] as string[],
    severityLevels: ["critical", "high", "medium", "low"],
  })
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({})
  const [isGenerating, setIsGenerating] = useState(false)

  const handleGenerate = async () => {
    setIsGenerating(true)

    // Simulate report generation
    setTimeout(() => {
      alert("Report generation started! You will be notified when it's ready.")
      setIsGenerating(false)
      onClose()
    }, 2000)
  }

  const reportTypes = [
    { value: "executive", label: "Executive Summary", description: "High-level overview for management" },
    { value: "technical", label: "Technical Report", description: "Detailed technical analysis" },
    { value: "compliance", label: "Compliance Report", description: "Regulatory compliance assessment" },
    { value: "summary", label: "Security Summary", description: "Quick overview of security status" },
    { value: "pentest", label: "Penetration Test", description: "Comprehensive security testing results" },
  ]

  const availableTargets = [
    "api.company.com",
    "app.company.com",
    "admin.company.com",
    "auth.company.com",
    "cdn.company.com",
  ]

  return (
    <div className="space-y-6">
      {/* Report Type Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Report Configuration
          </CardTitle>
          <CardDescription>Configure the type and scope of your security report</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Report Title</Label>
            <Input
              id="title"
              placeholder="Enter report title..."
              value={reportData.title}
              onChange={(e) => setReportData({ ...reportData, title: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Report Type</Label>
            <Select value={reportData.type} onValueChange={(value) => setReportData({ ...reportData, type: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select report type" />
              </SelectTrigger>
              <SelectContent>
                {reportTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div>
                      <div className="font-medium">{type.label}</div>
                      <div className="text-sm text-muted-foreground">{type.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="Add a description for this report..."
              value={reportData.description}
              onChange={(e) => setReportData({ ...reportData, description: e.target.value })}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Date Range Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5" />
            Scan Period
          </CardTitle>
          <CardDescription>Select the time period for vulnerability data</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>From Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateRange.from && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange.from ? format(dateRange.from, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateRange.from}
                    onSelect={(date) => setDateRange({ ...dateRange, from: date })}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label>To Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !dateRange.to && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange.to ? format(dateRange.to, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={dateRange.to}
                    onSelect={(date) => setDateRange({ ...dateRange, to: date })}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Target Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Target Selection
          </CardTitle>
          <CardDescription>Choose which targets to include in the report</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {availableTargets.map((target) => (
              <div key={target} className="flex items-center space-x-2">
                <Checkbox
                  id={target}
                  checked={reportData.targets.includes(target)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setReportData({ ...reportData, targets: [...reportData.targets, target] })
                    } else {
                      setReportData({ ...reportData, targets: reportData.targets.filter((t) => t !== target) })
                    }
                  }}
                />
                <Label htmlFor={target} className="text-sm font-medium">
                  {target}
                </Label>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Report Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Report Options
          </CardTitle>
          <CardDescription>Customize what to include in your report</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="executiveSummary"
                checked={reportData.includeExecutiveSummary}
                onCheckedChange={(checked) =>
                  setReportData({ ...reportData, includeExecutiveSummary: checked as boolean })
                }
              />
              <Label htmlFor="executiveSummary" className="text-sm">
                Executive Summary
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="technicalDetails"
                checked={reportData.includeTechnicalDetails}
                onCheckedChange={(checked) =>
                  setReportData({ ...reportData, includeTechnicalDetails: checked as boolean })
                }
              />
              <Label htmlFor="technicalDetails" className="text-sm">
                Technical Details
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="recommendations"
                checked={reportData.includeRecommendations}
                onCheckedChange={(checked) =>
                  setReportData({ ...reportData, includeRecommendations: checked as boolean })
                }
              />
              <Label htmlFor="recommendations" className="text-sm">
                Recommendations
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="charts"
                checked={reportData.includeCharts}
                onCheckedChange={(checked) => setReportData({ ...reportData, includeCharts: checked as boolean })}
              />
              <Label htmlFor="charts" className="text-sm">
                Charts & Graphs
              </Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Export Format</Label>
            <Select
              value={reportData.format}
              onValueChange={(value) => setReportData({ ...reportData, format: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pdf">PDF Document</SelectItem>
                <SelectItem value="html">HTML Report</SelectItem>
                <SelectItem value="csv">CSV Data</SelectItem>
                <SelectItem value="json">JSON Export</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-border">
        <Button variant="outline" onClick={onClose} disabled={isGenerating}>
          Cancel
        </Button>
        <Button onClick={handleGenerate} disabled={isGenerating || !reportData.title || !reportData.type}>
          {isGenerating ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
              Generating...
            </>
          ) : (
            <>
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </>
          )}
        </Button>
      </div>
    </div>
  )
}
