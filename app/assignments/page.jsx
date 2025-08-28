"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Calendar } from "@/components/ui/calendar"
import {
  Upload,
  FileText,
  CalendarIcon,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Shield,
  TrendingDown,
  Eye,
  Download,
  Scan,
} from "lucide-react"
import Link from "next/link"

const assignments = [
  {
    id: 1,
    title: "Calculus Integration Assignment",
    subject: "Mathematics",
    dueDate: "2024-02-15",
    status: "pending",
    submitted: false,
    grade: null,
    plagiarismScore: null,
  },
  {
    id: 2,
    title: "Quantum Mechanics Lab Report",
    subject: "Physics",
    dueDate: "2024-02-12",
    status: "submitted",
    submitted: true,
    grade: 92,
    plagiarismScore: 5,
  },
  {
    id: 3,
    title: "Organic Chemistry Synthesis",
    subject: "Chemistry",
    dueDate: "2024-02-20",
    status: "pending",
    submitted: false,
    grade: null,
    plagiarismScore: null,
  },
  {
    id: 4,
    title: "Data Structures Implementation",
    subject: "Computer Science",
    dueDate: "2024-02-10",
    status: "graded",
    submitted: true,
    grade: 95,
    plagiarismScore: 2,
  },
]

const attendanceData = [
  { date: "2024-02-01", status: "present", subject: "Mathematics" },
  { date: "2024-02-01", status: "present", subject: "Physics" },
  { date: "2024-02-02", status: "absent", subject: "Chemistry" },
  { date: "2024-02-02", status: "present", subject: "Computer Science" },
  { date: "2024-02-03", status: "present", subject: "Mathematics" },
  { date: "2024-02-03", status: "late", subject: "Physics" },
  { date: "2024-02-04", status: "absent", subject: "Chemistry" },
  { date: "2024-02-04", status: "present", subject: "Computer Science" },
]

const lowAttendanceAlerts = [
  {
    subject: "Chemistry",
    attendanceRate: 75,
    missedClasses: 3,
    trend: "declining",
    recommendation: "Schedule makeup sessions and review missed material",
  },
  {
    subject: "Physics",
    attendanceRate: 85,
    missedClasses: 2,
    trend: "stable",
    recommendation: "Maintain current attendance pattern",
  },
]

export default function AssignmentsPage() {
  const [activeTab, setActiveTab] = useState("assignments")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [plagiarismChecking, setPlagiarismChecking] = useState(false)
  const [plagiarismResult, setPlagiarismResult] = useState<number | null>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      setUploadedFile(file)
      // Simulate plagiarism check
      setPlagiarismChecking(true)
      setTimeout(() => {
        setPlagiarismChecking(false)
        setPlagiarismResult(Math.floor(Math.random() * 15) + 1) // 1-15% plagiarism
      }, 3000)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20"
      case "submitted":
        return "text-blue-600 bg-blue-100 dark:bg-blue-900/20"
      case "graded":
        return "text-green-600 bg-green-100 dark:bg-green-900/20"
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900/20"
    }
  }

  const getAttendanceColor = (status: string) => {
    switch (status) {
      case "present":
        return "bg-green-500"
      case "absent":
        return "bg-red-500"
      case "late":
        return "bg-yellow-500"
      default:
        return "bg-gray-300"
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
              <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">Assignments & Attendance</h1>
              <p className="text-muted-foreground font-source-sans mt-1">
                Track your assignments and monitor attendance patterns with AI insights
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-source-sans">
              <Shield className="w-3 h-3 mr-1" />
              Plagiarism Detection
            </Badge>
            <Badge variant="outline" className="font-source-sans">
              <TrendingDown className="w-3 h-3 mr-1" />
              AI Attendance Analysis
            </Badge>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:grid-cols-3">
            <TabsTrigger value="assignments" className="font-source-sans">
              Assignments
            </TabsTrigger>
            <TabsTrigger value="attendance" className="font-source-sans">
              Attendance
            </TabsTrigger>
            <TabsTrigger value="upload" className="font-source-sans">
              Upload Assignment
            </TabsTrigger>
          </TabsList>

          <TabsContent value="assignments" className="space-y-6">
            <div className="grid gap-6">
              {assignments.map((assignment) => (
                <Card key={assignment.id} className="bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-playfair text-lg flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" />
                        {assignment.title}
                      </CardTitle>
                      <Badge className={getStatusColor(assignment.status)}>{assignment.status}</Badge>
                    </div>
                    <CardDescription className="font-source-sans">{assignment.subject}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                        <span className="font-source-sans text-sm text-muted-foreground">
                          Due: {new Date(assignment.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                      {assignment.grade && (
                        <div className="flex items-center gap-2">
                          <span className="font-source-sans text-sm text-muted-foreground">Grade:</span>
                          <Badge variant="outline" className="font-source-sans">
                            {assignment.grade}%
                          </Badge>
                        </div>
                      )}
                    </div>

                    {assignment.submitted && assignment.plagiarismScore !== null && (
                      <div className="bg-muted/50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-source-sans text-sm font-medium">Plagiarism Check</span>
                          <Badge
                            variant={assignment.plagiarismScore < 10 ? "outline" : "destructive"}
                            className="font-source-sans text-xs"
                          >
                            {assignment.plagiarismScore}% similarity
                          </Badge>
                        </div>
                        <Progress value={assignment.plagiarismScore} className="h-2" />
                        <p className="text-xs font-source-sans text-muted-foreground mt-2">
                          {assignment.plagiarismScore < 10
                            ? "Low similarity detected - Good originality"
                            : "Moderate similarity detected - Review sources"}
                        </p>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      {assignment.submitted ? (
                        <>
                          <Button variant="outline" size="sm" className="font-source-sans bg-transparent">
                            <Eye className="w-4 h-4 mr-2" />
                            View Submission
                          </Button>
                          <Button variant="outline" size="sm" className="font-source-sans bg-transparent">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </>
                      ) : (
                        <Button size="sm" className="font-source-sans">
                          <Upload className="w-4 h-4 mr-2" />
                          Submit Assignment
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="attendance" className="space-y-6">
            {/* AI Attendance Alerts */}
            {lowAttendanceAlerts.map((alert, index) => (
              <Card
                key={index}
                className="bg-gradient-to-r from-yellow-50 to-red-50 dark:from-yellow-900/10 dark:to-red-900/10 border-yellow-200 dark:border-yellow-800"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-yellow-100 dark:bg-yellow-900/20 rounded-full p-3">
                      <AlertTriangle className="w-6 h-6 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">
                        Low Attendance Alert: {alert.subject}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div>
                          <p className="text-sm font-source-sans text-muted-foreground">Attendance Rate</p>
                          <p className="text-2xl font-bold font-source-sans text-yellow-600">{alert.attendanceRate}%</p>
                        </div>
                        <div>
                          <p className="text-sm font-source-sans text-muted-foreground">Missed Classes</p>
                          <p className="text-2xl font-bold font-source-sans text-red-600">{alert.missedClasses}</p>
                        </div>
                        <div>
                          <p className="text-sm font-source-sans text-muted-foreground">Trend</p>
                          <Badge
                            variant={alert.trend === "declining" ? "destructive" : "secondary"}
                            className="font-source-sans"
                          >
                            {alert.trend}
                          </Badge>
                        </div>
                      </div>
                      <div className="bg-white/50 dark:bg-black/20 rounded-lg p-3">
                        <p className="text-sm font-source-sans font-medium text-foreground mb-1">AI Recommendation:</p>
                        <p className="text-sm font-source-sans text-muted-foreground">{alert.recommendation}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Attendance Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl flex items-center gap-2">
                    <CalendarIcon className="w-5 h-5 text-primary" />
                    Attendance Calendar
                  </CardTitle>
                  <CardDescription className="font-source-sans">
                    Click on dates to view detailed attendance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl">Attendance Summary</CardTitle>
                  <CardDescription className="font-source-sans">Overall attendance statistics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-source-sans text-sm">Mathematics</span>
                      <div className="flex items-center gap-2">
                        <Progress value={95} className="w-20 h-2" />
                        <span className="font-source-sans text-sm font-medium">95%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-source-sans text-sm">Physics</span>
                      <div className="flex items-center gap-2">
                        <Progress value={85} className="w-20 h-2" />
                        <span className="font-source-sans text-sm font-medium">85%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-source-sans text-sm">Chemistry</span>
                      <div className="flex items-center gap-2">
                        <Progress value={75} className="w-20 h-2" />
                        <span className="font-source-sans text-sm font-medium">75%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-source-sans text-sm">Computer Science</span>
                      <div className="flex items-center gap-2">
                        <Progress value={98} className="w-20 h-2" />
                        <span className="font-source-sans text-sm font-medium">98%</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="font-source-sans font-medium">Overall Attendance</span>
                      <span className="font-source-sans text-lg font-bold text-primary">88%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Attendance */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl">Recent Attendance</CardTitle>
                <CardDescription className="font-source-sans">Last 7 days attendance record</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {attendanceData.slice(0, 8).map((record, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${getAttendanceColor(record.status)}`} />
                        <span className="font-source-sans text-sm">{record.subject}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-source-sans text-sm text-muted-foreground">
                          {new Date(record.date).toLocaleDateString()}
                        </span>
                        <Badge
                          variant={record.status === "present" ? "outline" : "secondary"}
                          className="font-source-sans text-xs capitalize"
                        >
                          {record.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="upload" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <Upload className="w-5 h-5 text-primary" />
                  Upload Assignment
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Upload your assignment with automatic plagiarism detection
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="assignment-title" className="font-source-sans">
                      Assignment Title
                    </Label>
                    <Input id="assignment-title" placeholder="Enter assignment title" className="font-source-sans" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="font-source-sans">
                      Subject
                    </Label>
                    <Input id="subject" placeholder="Select subject" className="font-source-sans" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="file-upload" className="font-source-sans">
                      Upload File
                    </Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      <input
                        id="file-upload"
                        type="file"
                        onChange={handleFileUpload}
                        className="hidden"
                        accept=".pdf,.doc,.docx,.txt"
                      />
                      <label htmlFor="file-upload" className="cursor-pointer">
                        <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="font-source-sans text-lg font-medium text-foreground mb-2">
                          Click to upload or drag and drop
                        </p>
                        <p className="font-source-sans text-sm text-muted-foreground">
                          PDF, DOC, DOCX, TXT files up to 10MB
                        </p>
                      </label>
                    </div>
                  </div>

                  {uploadedFile && (
                    <Card className="bg-muted/30">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5 text-primary" />
                            <div>
                              <p className="font-source-sans font-medium">{uploadedFile.name}</p>
                              <p className="font-source-sans text-sm text-muted-foreground">
                                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                              </p>
                            </div>
                          </div>
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {plagiarismChecking && (
                    <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="bg-primary/20 rounded-full p-3">
                            <Scan className="w-6 h-6 text-primary animate-spin" />
                          </div>
                          <div>
                            <h3 className="font-playfair text-lg font-semibold text-foreground mb-1">
                              AI Plagiarism Check in Progress
                            </h3>
                            <p className="font-source-sans text-muted-foreground">
                              Analyzing your document for originality...
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {plagiarismResult !== null && (
                    <Card className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900/10 dark:to-blue-900/10 border-green-200 dark:border-green-800">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="bg-green-100 dark:bg-green-900/20 rounded-full p-3">
                            <Shield className="w-6 h-6 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-playfair text-lg font-semibold text-foreground mb-2">
                              Plagiarism Check Complete
                            </h3>
                            <div className="flex items-center gap-4 mb-3">
                              <div>
                                <p className="font-source-sans text-sm text-muted-foreground">Similarity Score</p>
                                <p className="font-source-sans text-2xl font-bold text-green-600">
                                  {plagiarismResult}%
                                </p>
                              </div>
                              <div className="flex-1">
                                <Progress value={plagiarismResult} className="h-3" />
                              </div>
                            </div>
                            <p className="font-source-sans text-sm text-muted-foreground">
                              {plagiarismResult < 10
                                ? "Excellent originality! Your work shows high authenticity."
                                : "Good originality with minor similarities detected."}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                <Button className="w-full font-source-sans" size="lg" disabled={!uploadedFile}>
                  <Upload className="w-4 h-4 mr-2" />
                  Submit Assignment
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
