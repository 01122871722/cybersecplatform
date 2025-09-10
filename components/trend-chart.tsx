"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const mockTrendData = [
  { date: "2024-01-01", vulnerabilities: 45, resolved: 32 },
  { date: "2024-01-02", vulnerabilities: 52, resolved: 28 },
  { date: "2024-01-03", vulnerabilities: 38, resolved: 45 },
  { date: "2024-01-04", vulnerabilities: 61, resolved: 35 },
  { date: "2024-01-05", vulnerabilities: 43, resolved: 52 },
  { date: "2024-01-06", vulnerabilities: 29, resolved: 38 },
  { date: "2024-01-07", vulnerabilities: 47, resolved: 41 },
  { date: "2024-01-08", vulnerabilities: 35, resolved: 47 },
  { date: "2024-01-09", vulnerabilities: 58, resolved: 33 },
  { date: "2024-01-10", vulnerabilities: 42, resolved: 49 },
  { date: "2024-01-11", vulnerabilities: 31, resolved: 44 },
  { date: "2024-01-12", vulnerabilities: 49, resolved: 36 },
  { date: "2024-01-13", vulnerabilities: 37, resolved: 51 },
  { date: "2024-01-14", vulnerabilities: 44, resolved: 39 },
  { date: "2024-01-15", vulnerabilities: 53, resolved: 42 },
]

function FallbackTrendChart() {
  return (
    <div className="w-full h-80 flex items-center justify-center">
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-sm">New Vulnerabilities</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm">Resolved Issues</span>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="p-3 rounded-lg border text-center">
              <p className="text-sm text-muted-foreground">Last 7 Days</p>
              <p className="text-lg font-bold text-red-500">47</p>
              <p className="text-xs text-muted-foreground">New Issues</p>
            </div>
            <div className="p-3 rounded-lg border text-center">
              <p className="text-sm text-muted-foreground">Resolved</p>
              <p className="text-lg font-bold text-green-500">42</p>
              <p className="text-xs text-muted-foreground">Fixed</p>
            </div>
            <div className="p-3 rounded-lg border text-center">
              <p className="text-sm text-muted-foreground">Trend</p>
              <p className="text-lg font-bold text-blue-500">↗ 12%</p>
              <p className="text-xs text-muted-foreground">Improvement</p>
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">Chart visualization temporarily unavailable</p>
      </div>
    </div>
  )
}

export function TrendChart() {
  try {
    const CustomTooltip = ({ active, payload, label }: any) => {
      if (active && payload && payload.length) {
        return (
          <div className="bg-popover border border-border rounded-lg p-3 shadow-lg">
            <p className="text-sm font-medium text-popover-foreground mb-2">{new Date(label).toLocaleDateString()}</p>
            {payload.map((entry: any, index: number) => (
              <p key={index} className="text-sm" style={{ color: entry.color }}>
                {entry.name}: {entry.value}
              </p>
            ))}
          </div>
        )
      }
      return null
    }

    return (
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={mockTrendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
            <XAxis
              dataKey="date"
              className="text-muted-foreground"
              tickFormatter={(value) => new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            />
            <YAxis className="text-muted-foreground" />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="vulnerabilities"
              stroke="#ef4444"
              strokeWidth={2}
              name="New Vulnerabilities"
              dot={{ fill: "#ef4444", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "#ef4444", strokeWidth: 2 }}
            />
            <Line
              type="monotone"
              dataKey="resolved"
              stroke="#22c55e"
              strokeWidth={2}
              name="Resolved Issues"
              dot={{ fill: "#22c55e", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: "#22c55e", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    )
  } catch (error) {
    console.log("[v0] Recharts not available, using fallback trend chart")
    return <FallbackTrendChart />
  }
}
