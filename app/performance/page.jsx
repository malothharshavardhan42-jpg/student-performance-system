"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, Brain, Target, Download, ArrowLeft, Zap, AlertTriangle, CheckCircle } from "lucide-react"
import Link from "next/link"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"

const performanceData = [
  { month: "Jan", math: 78, physics: 82, chemistry: 75, cs: 88 },
  { month: "Feb", math: 82, physics: 85, chemistry: 78, cs: 90 },
  { month: "Mar", math: 79, physics: 80, chemistry: 82, cs: 92 },
  { month: "Apr", math: 85, physics: 88, chemistry: 85, cs: 94 },
  { month: "May", math: 88, physics: 90, chemistry: 87, cs: 95 },
  { month: "Jun", math: 92, physics: 88, chemistry: 90, cs: 97 },
]

const radarData = [
  { subject: "Mathematics", current: 92, predicted: 95, fullMark: 100 },
  { subject: "Physics", current: 88, predicted: 90, fullMark: 100 },
  { subject: "Chemistry", current: 90, predicted: 88, fullMark: 100 },
  { subject: "Computer Science", current: 97, predicted: 98, fullMark: 100 },
  { subject: "English", current: 85, predicted: 87, fullMark: 100 },
  { subject: "Statistics", current: 89, predicted: 92, fullMark: 100 },
]

const predictionData = [
  { month: "Jul", predicted: 94, confidence: 85 },
  { month: "Aug", predicted: 96, confidence: 82 },
  { month: "Sep", predicted: 95, confidence: 78 },
  { month: "Oct", predicted: 97, confidence: 75 },
  { month: "Nov", predicted: 98, confidence: 72 },
  { month: "Dec", predicted: 99, confidence: 70 },
]

export default function PerformancePage() {
  const [selectedSemester, setSelectedSemester] = useState("current")
  const [selectedYear, setSelectedYear] = useState("2024")
  const [activeTab, setActiveTab] = useState("overview")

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
              <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">Performance Analysis</h1>
              <p className="text-muted-foreground font-source-sans mt-1">
                AI-powered insights into your academic performance
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Select value={selectedSemester} onValueChange={setSelectedSemester}>
              <SelectTrigger className="w-40 font-source-sans">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">Current Semester</SelectItem>
                <SelectItem value="previous">Previous Semester</SelectItem>
                <SelectItem value="all">All Semesters</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-32 font-source-sans">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="font-source-sans bg-transparent">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* AI Predictions Alert */}
        <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-accent/20 rounded-full p-3">
                <Brain className="w-6 h-6 text-accent" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-4 h-4 text-accent" />
                  <span className="text-sm font-source-sans font-medium text-accent">AI Performance Prediction</span>
                </div>
                <p className="font-source-sans text-foreground mb-3">
                  Based on your current trajectory, you're predicted to achieve a <strong>3.9 GPA</strong> this semester
                  with 85% confidence.
                </p>
                <div className="flex items-center gap-4">
                  <Badge variant="outline" className="text-green-600 border-green-600">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    Improving Trend
                  </Badge>
                  <Badge variant="outline" className="text-blue-600 border-blue-600">
                    <Target className="w-3 h-3 mr-1" />
                    On Track for Goals
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Analytics Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="overview" className="font-source-sans">
              Overview
            </TabsTrigger>
            <TabsTrigger value="subjects" className="font-source-sans">
              By Subject
            </TabsTrigger>
            <TabsTrigger value="predictions" className="font-source-sans">
              AI Predictions
            </TabsTrigger>
            <TabsTrigger value="comparison" className="font-source-sans">
              Radar Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Performance Trend */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  Overall Performance Trend
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Your academic performance across all subjects over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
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
                      <Line
                        type="monotone"
                        dataKey="math"
                        stroke="hsl(var(--chart-1))"
                        strokeWidth={2}
                        name="Mathematics"
                      />
                      <Line
                        type="monotone"
                        dataKey="physics"
                        stroke="hsl(var(--chart-2))"
                        strokeWidth={2}
                        name="Physics"
                      />
                      <Line
                        type="monotone"
                        dataKey="chemistry"
                        stroke="hsl(var(--chart-3))"
                        strokeWidth={2}
                        name="Chemistry"
                      />
                      <Line
                        type="monotone"
                        dataKey="cs"
                        stroke="hsl(var(--primary))"
                        strokeWidth={2}
                        name="Computer Science"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-source-sans text-muted-foreground">Current GPA</p>
                      <p className="text-2xl font-bold font-source-sans">3.8</p>
                    </div>
                    <TrendingUp className="w-8 h-8 text-green-600" />
                  </div>
                  <p className="text-xs font-source-sans text-green-600 mt-2">+0.2 from last semester</p>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-source-sans text-muted-foreground">Best Subject</p>
                      <p className="text-2xl font-bold font-source-sans">CS</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-xs font-source-sans text-primary mt-2">97% average score</p>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-source-sans text-muted-foreground">Improvement Area</p>
                      <p className="text-2xl font-bold font-source-sans">Chemistry</p>
                    </div>
                    <AlertTriangle className="w-8 h-8 text-yellow-600" />
                  </div>
                  <p className="text-xs font-source-sans text-yellow-600 mt-2">Needs attention</p>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-source-sans text-muted-foreground">Study Streak</p>
                      <p className="text-2xl font-bold font-source-sans">12</p>
                    </div>
                    <Target className="w-8 h-8 text-accent" />
                  </div>
                  <p className="text-xs font-source-sans text-accent mt-2">Days consecutive</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="subjects" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl">Subject-wise Performance</CardTitle>
                <CardDescription className="font-source-sans">
                  Detailed breakdown of performance by subject
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={performanceData}>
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
                      <Bar dataKey="math" fill="hsl(var(--chart-1))" name="Mathematics" />
                      <Bar dataKey="physics" fill="hsl(var(--chart-2))" name="Physics" />
                      <Bar dataKey="chemistry" fill="hsl(var(--chart-3))" name="Chemistry" />
                      <Bar dataKey="cs" fill="hsl(var(--primary))" name="Computer Science" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <Brain className="w-5 h-5 text-accent" />
                  AI Performance Predictions
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Machine learning predictions for your future performance
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={predictionData}>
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
                        dataKey="predicted"
                        stroke="hsl(var(--accent))"
                        fill="hsl(var(--accent) / 0.2)"
                        strokeWidth={2}
                        name="Predicted Score"
                      />
                      <Area
                        type="monotone"
                        dataKey="confidence"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary) / 0.1)"
                        strokeWidth={1}
                        name="Confidence %"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl">Radar Analysis</CardTitle>
                <CardDescription className="font-source-sans">
                  Current vs predicted performance across all subjects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="hsl(var(--border))" />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                      <PolarRadiusAxis
                        angle={90}
                        domain={[0, 100]}
                        tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                      />
                      <Radar
                        name="Current"
                        dataKey="current"
                        stroke="hsl(var(--primary))"
                        fill="hsl(var(--primary) / 0.2)"
                        strokeWidth={2}
                      />
                      <Radar
                        name="Predicted"
                        dataKey="predicted"
                        stroke="hsl(var(--accent))"
                        fill="hsl(var(--accent) / 0.1)"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "hsl(var(--card))",
                          border: "1px solid hsl(var(--border))",
                          borderRadius: "8px",
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
