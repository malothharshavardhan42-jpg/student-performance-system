"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  User,
  TrendingUp,
  BookOpen,
  Calendar,
  Award,
  Target,
  Brain,
  ChevronRight,
  Sparkles,
  Clock,
  BarChart3,
} from "lucide-react"
import Link from "next/link"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const performanceData = [
  { month: "Jan", score: 78 },
  { month: "Feb", score: 82 },
  { month: "Mar", score: 79 },
  { month: "Apr", score: 85 },
  { month: "May", score: 88 },
  { month: "Jun", score: 92 },
]

const subjectData = [
  { name: "Mathematics", value: 92, color: "hsl(var(--chart-1))" },
  { name: "Physics", value: 88, color: "hsl(var(--chart-2))" },
  { name: "Chemistry", value: 85, color: "hsl(var(--chart-3))" },
  { name: "Computer Science", value: 95, color: "hsl(var(--primary))" },
]

const motivationalQuotes = [
  "Your potential is endless. Keep pushing forward!",
  "Every expert was once a beginner. Keep learning!",
  "Success is the sum of small efforts repeated daily.",
  "The future belongs to those who believe in their dreams.",
  "Your only limit is your mind. Think bigger!",
]

export default function DashboardPage() {
  const [currentQuote, setCurrentQuote] = useState("")
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    // AI-generated motivational quote (simulated)
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]
    setCurrentQuote(randomQuote)

    // Update time every minute
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 60000)

    return () => clearInterval(timer)
  }, [])

  const getGreeting = () => {
    const hour = currentTime.getHours()
    if (hour < 12) return "Good Morning"
    if (hour < 17) return "Good Afternoon"
    return "Good Evening"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">{getGreeting()}, John! 👋</h1>
            <p className="text-muted-foreground font-source-sans mt-1">Ready to achieve your academic goals today?</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-source-sans">
              <Clock className="w-3 h-3 mr-1" />
              {currentTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </Badge>
            <Link href="/performance">
              <Button className="font-source-sans">
                View Full Analytics
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* AI Motivational Quote */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/20 rounded-full p-3">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span className="text-sm font-source-sans font-medium text-accent">AI Daily Motivation</span>
                </div>
                <p className="font-source-sans text-lg text-foreground italic">"{currentQuote}"</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <Card className="lg:col-span-1 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="font-playfair text-xl">Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-16 h-16 border-2 border-primary/20">
                  <AvatarImage src="/diverse-student-profiles.png" />
                  <AvatarFallback className="bg-primary/10 text-primary font-source-sans text-lg">JD</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-source-sans font-semibold text-lg">John Doe</h3>
                  <p className="text-muted-foreground font-source-sans text-sm">Computer Science</p>
                  <Badge variant="secondary" className="mt-1 text-xs">
                    3rd Year
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-source-sans text-sm text-muted-foreground">Overall GPA</span>
                  <span className="font-source-sans font-semibold text-primary">3.8/4.0</span>
                </div>
                <Progress value={95} className="h-2" />

                <div className="flex items-center justify-between">
                  <span className="font-source-sans text-sm text-muted-foreground">Attendance</span>
                  <span className="font-source-sans font-semibold text-green-600">92%</span>
                </div>
                <Progress value={92} className="h-2" />
              </div>

              <Button variant="outline" className="w-full font-source-sans bg-transparent">
                <User className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </CardContent>
          </Card>

          {/* Performance Overview */}
          <Card className="lg:col-span-2 bg-card/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="font-playfair text-xl flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Performance Overview
              </CardTitle>
              <CardDescription className="font-source-sans">
                Your academic progress over the last 6 months
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceData}>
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
                      dataKey="score"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary) / 0.2)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats and Subject Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Quick Stats */}
          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 rounded-full p-3">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-source-sans">12</p>
                  <p className="text-sm text-muted-foreground font-source-sans">Active Courses</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-accent/10 rounded-full p-3">
                  <Calendar className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-source-sans">8</p>
                  <p className="text-sm text-muted-foreground font-source-sans">Assignments Due</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 dark:bg-green-900/20 rounded-full p-3">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-source-sans">15</p>
                  <p className="text-sm text-muted-foreground font-source-sans">Achievements</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900/20 rounded-full p-3">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-source-sans">89%</p>
                  <p className="text-sm text-muted-foreground font-source-sans">Goal Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Subject Performance */}
        <Card className="bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="font-playfair text-xl flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              Subject Performance
            </CardTitle>
            <CardDescription className="font-source-sans">Current semester performance breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={subjectData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {subjectData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                {subjectData.map((subject, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: subject.color }} />
                      <span className="font-source-sans text-sm">{subject.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={subject.value} className="w-20 h-2" />
                      <span className="font-source-sans text-sm font-medium w-8">{subject.value}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/assignments">
            <Card className="bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span className="font-source-sans font-medium">View Assignments</span>
                  <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/ai-insights">
            <Card className="bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <Brain className="w-5 h-5 text-accent" />
                  <span className="font-source-sans font-medium">AI Insights</span>
                  <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/reports">
            <Card className="bg-card/80 backdrop-blur-sm hover:bg-card/90 transition-colors cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  <span className="font-source-sans font-medium">Generate Report</span>
                  <ChevronRight className="w-4 h-4 ml-auto text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}
