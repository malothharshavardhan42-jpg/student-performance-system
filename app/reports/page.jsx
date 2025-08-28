"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Download,
  FileText,
  Share2,
  Calendar,
  TrendingUp,
  ArrowLeft,
  Brain,
  Target,
  Award,
  BookOpen,
  Clock,
  Mail,
  Printer,
} from "lucide-react"
import Link from "next/link"
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

const progressTimelineData = [
  { month: "Sep 2023", gpa: 3.2, attendance: 85, assignments: 78 },
  { month: "Oct 2023", gpa: 3.4, attendance: 88, assignments: 82 },
  { month: "Nov 2023", gpa: 3.5, attendance: 90, assignments: 85 },
  { month: "Dec 2023", gpa: 3.6, attendance: 87, assignments: 88 },
  { month: "Jan 2024", gpa: 3.7, attendance: 92, assignments: 90 },
  { month: "Feb 2024", gpa: 3.8, attendance: 89, assignments: 92 },
]

const reportTemplates = [
  {
    id: 1,
    title: "Comprehensive Academic Report",
    description: "Complete overview of academic performance with AI insights",
    type: "comprehensive",
    pages: 12,
    sections: ["Performance Summary", "Subject Analysis", "AI Recommendations", "Progress Timeline"],
    formats: ["PDF", "Excel"],
  },
  {
    id: 2,
    title: "Performance Summary",
    description: "Quick overview of key metrics and achievements",
    type: "summary",
    pages: 4,
    sections: ["GPA Trends", "Attendance", "Top Achievements"],
    formats: ["PDF"],
  },
  {
    id: 3,
    title: "Subject-wise Analysis",
    description: "Detailed breakdown by individual subjects",
    type: "subject",
    pages: 8,
    sections: ["Subject Performance", "Comparative Analysis", "Improvement Areas"],
    formats: ["PDF", "Excel"],
  },
  {
    id: 4,
    title: "AI Insights Report",
    description: "AI-powered predictions and personalized recommendations",
    type: "ai",
    pages: 6,
    sections: ["Learning Patterns", "Predictions", "Smart Recommendations"],
    formats: ["PDF"],
  },
]

const milestones = [
  {
    date: "2023-09-15",
    title: "Semester Started",
    description: "Beginning of Fall 2023 semester",
    type: "start",
    gpa: 3.2,
  },
  {
    date: "2023-10-20",
    title: "First Major Achievement",
    description: "Achieved 90% in Computer Science midterm",
    type: "achievement",
    gpa: 3.4,
  },
  {
    date: "2023-12-10",
    title: "GPA Milestone",
    description: "Crossed 3.5 GPA threshold",
    type: "milestone",
    gpa: 3.6,
  },
  {
    date: "2024-01-15",
    title: "Perfect Attendance Month",
    description: "100% attendance in January",
    type: "achievement",
    gpa: 3.7,
  },
  {
    date: "2024-02-28",
    title: "Current Status",
    description: "Maintaining strong academic performance",
    type: "current",
    gpa: 3.8,
  },
]

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState("generate")
  const [selectedPeriod, setSelectedPeriod] = useState("semester")
  const [selectedFormat, setSelectedFormat] = useState("pdf")
  const [generatingReport, setGeneratingReport] = useState(false)

  const handleGenerateReport = (reportId: number) => {
    setGeneratingReport(true)
    // Simulate report generation
    setTimeout(() => {
      setGeneratingReport(false)
      // In a real app, this would trigger the download
      console.log(`Generating report ${reportId}`)
    }, 3000)
  }

  const getMilestoneIcon = (type: string) => {
    switch (type) {
      case "start":
        return <BookOpen className="w-4 h-4" />
      case "achievement":
        return <Award className="w-4 h-4" />
      case "milestone":
        return <Target className="w-4 h-4" />
      case "current":
        return <TrendingUp className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getMilestoneColor = (type: string) => {
    switch (type) {
      case "start":
        return "bg-blue-500"
      case "achievement":
        return "bg-green-500"
      case "milestone":
        return "bg-purple-500"
      case "current":
        return "bg-primary"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <div>
              <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">Reports & Downloads</h1>
              <p className="text-muted-foreground font-source-sans mt-1">
                Generate AI-enhanced performance reports and track your academic journey
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-source-sans">
              <Brain className="w-3 h-3 mr-1" />
              AI Enhanced
            </Badge>
            <Badge variant="outline" className="font-source-sans">
              <FileText className="w-3 h-3 mr-1" />
              Multiple Formats
            </Badge>
          </div>
        </div>

        {/* AI Report Generation Status */}
        {generatingReport && (
          <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-primary/20 rounded-full p-3">
                  <Brain className="w-6 h-6 text-primary animate-pulse" />
                </div>
                <div className="flex-1">
                  <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">
                    AI Report Generation in Progress
                  </h3>
                  <p className="font-source-sans text-muted-foreground mb-3">
                    Our AI is analyzing your data and generating personalized insights...
                  </p>
                  <Progress value={65} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="generate" className="font-source-sans">
              Generate Reports
            </TabsTrigger>
            <TabsTrigger value="timeline" className="font-source-sans">
              Progress Timeline
            </TabsTrigger>
            <TabsTrigger value="export" className="font-source-sans">
              Export & Share
            </TabsTrigger>
          </TabsList>

          <TabsContent value="generate" className="space-y-6">
            {/* Report Filters */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl">Report Configuration</CardTitle>
                <CardDescription className="font-source-sans">
                  Customize your report parameters before generation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-source-sans font-medium">Time Period</label>
                    <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                      <SelectTrigger className="font-source-sans">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="semester">Current Semester</SelectItem>
                        <SelectItem value="year">Academic Year</SelectItem>
                        <SelectItem value="all">All Time</SelectItem>
                        <SelectItem value="custom">Custom Range</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-source-sans font-medium">Format</label>
                    <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                      <SelectTrigger className="font-source-sans">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF Document</SelectItem>
                        <SelectItem value="excel">Excel Spreadsheet</SelectItem>
                        <SelectItem value="both">Both Formats</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-source-sans font-medium">AI Analysis Level</label>
                    <Select defaultValue="comprehensive">
                      <SelectTrigger className="font-source-sans">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="basic">Basic Insights</SelectItem>
                        <SelectItem value="standard">Standard Analysis</SelectItem>
                        <SelectItem value="comprehensive">Comprehensive AI</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Report Templates */}
            <div className="grid gap-6">
              {reportTemplates.map((template) => (
                <Card key={template.id} className="bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-playfair text-lg flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        {template.title}
                      </CardTitle>
                      <Badge variant="outline" className="font-source-sans">
                        {template.pages} pages
                      </Badge>
                    </div>
                    <CardDescription className="font-source-sans">{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm font-source-sans font-medium text-foreground">Included Sections:</p>
                      <div className="flex flex-wrap gap-2">
                        {template.sections.map((section, index) => (
                          <Badge key={index} variant="secondary" className="font-source-sans text-xs">
                            {section}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-source-sans text-muted-foreground">Available formats:</span>
                        {template.formats.map((format, index) => (
                          <Badge key={index} variant="outline" className="font-source-sans text-xs">
                            {format}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="font-source-sans bg-transparent"
                          disabled={generatingReport}
                        >
                          <Printer className="w-4 h-4 mr-2" />
                          Preview
                        </Button>
                        <Button
                          size="sm"
                          className="font-source-sans"
                          onClick={() => handleGenerateReport(template.id)}
                          disabled={generatingReport}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Generate
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="space-y-6">
            {/* Progress Chart */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Academic Progress Timeline
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Visual representation of your academic journey over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={progressTimelineData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                      <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="gpa"
                        stackId="1"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary) / 0.2)"
                        name="GPA"
                      />
                      <Area
                        type="monotone"
                        dataKey="attendance"
                        stackId="2"
                        stroke="hsl(var(--accent))"
                        fill="hsl(var(--accent) / 0.2)"
                        name="Attendance %"
                      />
                      <Area
                        type="monotone"
                        dataKey="assignments"
                        stackId="3"
                        stroke="hsl(var(--chart-3))"
                        fill="hsl(var(--chart-3) / 0.2)"
                        name="Assignment Avg"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Milestone Timeline */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  Key Milestones
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Important achievements and events in your academic journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-10 h-10 rounded-full ${getMilestoneColor(milestone.type)} flex items-center justify-center text-white`}
                        >
                          {getMilestoneIcon(milestone.type)}
                        </div>
                        {index < milestones.length - 1 && <div className="w-0.5 h-12 bg-border mt-2" />}
                      </div>
                      <div className="flex-1 pb-6">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-playfair text-lg font-semibold">{milestone.title}</h3>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="font-source-sans text-xs">
                              GPA: {milestone.gpa}
                            </Badge>
                            <span className="text-sm font-source-sans text-muted-foreground">
                              {new Date(milestone.date).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <p className="font-source-sans text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="export" className="space-y-6">
            {/* Export Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl flex items-center gap-2">
                    <Download className="w-5 h-5 text-primary" />
                    Export Data
                  </CardTitle>
                  <CardDescription className="font-source-sans">
                    Download your academic data in various formats
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <FileText className="w-4 h-4 mr-2" />
                      Export as PDF Report
                    </Button>
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <FileText className="w-4 h-4 mr-2" />
                      Export as Excel Spreadsheet
                    </Button>
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export Raw Data (JSON)
                    </Button>
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      Export Calendar Events
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl flex items-center gap-2">
                    <Share2 className="w-5 h-5 text-accent" />
                    Share Reports
                  </CardTitle>
                  <CardDescription className="font-source-sans">Share your achievements with others</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <Mail className="w-4 h-4 mr-2" />
                      Email to Parents/Guardians
                    </Button>
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share Achievement Link
                    </Button>
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <FileText className="w-4 h-4 mr-2" />
                      Generate Public Portfolio
                    </Button>
                    <Button className="w-full font-source-sans justify-start bg-transparent" variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Create Transcript Request
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Exports */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl">Recent Exports</CardTitle>
                <CardDescription className="font-source-sans">
                  Your recently generated reports and exports
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { name: "Semester Report - Fall 2023.pdf", date: "2024-02-15", size: "2.4 MB" },
                    { name: "Performance Analysis.xlsx", date: "2024-02-10", size: "1.8 MB" },
                    { name: "AI Insights Report.pdf", date: "2024-02-05", size: "3.1 MB" },
                  ].map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-source-sans font-medium">{file.name}</p>
                          <p className="font-source-sans text-sm text-muted-foreground">
                            {file.date} • {file.size}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
