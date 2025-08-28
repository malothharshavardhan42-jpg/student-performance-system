"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Trophy,
  Medal,
  Star,
  TrendingUp,
  Users,
  Target,
  ArrowLeft,
  Crown,
  Award,
  Zap,
  Brain,
  BookOpen,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts"

const leaderboardData = [
  {
    rank: 1,
    name: "Sarah Chen",
    gpa: 3.95,
    points: 2450,
    avatar: "/asian-female-student.png",
    badges: ["Top Performer", "Consistent", "Math Wizard"],
    trend: "up",
  },
  {
    rank: 2,
    name: "John Doe",
    gpa: 3.8,
    points: 2280,
    avatar: "/male-student.png",
    badges: ["Rising Star", "CS Expert", "Team Player"],
    trend: "up",
    isCurrentUser: true,
  },
  {
    rank: 3,
    name: "Maria Rodriguez",
    gpa: 3.75,
    points: 2150,
    avatar: "/latina-female-student.png",
    badges: ["Creative", "Physics Pro", "Leader"],
    trend: "stable",
  },
  {
    rank: 4,
    name: "Alex Kim",
    gpa: 3.72,
    points: 2080,
    avatar: "/asian-male-student.png",
    badges: ["Analytical", "Chemistry Star"],
    trend: "down",
  },
  {
    rank: 5,
    name: "Emma Wilson",
    gpa: 3.68,
    points: 1950,
    avatar: "/female-student-blonde.png",
    badges: ["Dedicated", "Math Expert"],
    trend: "up",
  },
]

const comparisonData = [
  { subject: "Mathematics", you: 92, classAverage: 78, topPerformer: 98 },
  { subject: "Physics", you: 88, classAverage: 82, topPerformer: 95 },
  { subject: "Chemistry", you: 90, classAverage: 75, topPerformer: 94 },
  { subject: "Computer Science", you: 97, classAverage: 85, topPerformer: 99 },
  { subject: "English", you: 85, classAverage: 80, topPerformer: 92 },
  { subject: "Statistics", you: 89, classAverage: 77, topPerformer: 96 },
]

const achievements = [
  {
    id: 1,
    title: "Academic Excellence",
    description: "Maintain GPA above 3.8 for 3 consecutive semesters",
    icon: Trophy,
    earned: true,
    rarity: "rare",
    points: 500,
  },
  {
    id: 2,
    title: "Perfect Attendance",
    description: "100% attendance for one full semester",
    icon: Target,
    earned: false,
    rarity: "epic",
    points: 750,
    progress: 85,
  },
  {
    id: 3,
    title: "Math Wizard",
    description: "Score above 95% in 5 consecutive math assignments",
    icon: Star,
    earned: true,
    rarity: "legendary",
    points: 1000,
  },
  {
    id: 4,
    title: "Team Player",
    description: "Complete 10 group projects with excellent ratings",
    icon: Users,
    earned: true,
    rarity: "common",
    points: 200,
  },
  {
    id: 5,
    title: "Research Pioneer",
    description: "Publish a research paper or present at conference",
    icon: BookOpen,
    earned: false,
    rarity: "legendary",
    points: 1500,
    progress: 30,
  },
]

const aiInsights = [
  {
    title: "Competitive Position",
    insight: "You're performing 18% above class average. Your strongest advantage is in Computer Science.",
    confidence: 94,
  },
  {
    title: "Improvement Opportunity",
    insight: "Focus on English to break into top 3. A 7% improvement would significantly boost your ranking.",
    confidence: 87,
  },
  {
    title: "Peer Learning",
    insight: "Sarah Chen excels in Mathematics. Consider study group collaboration for mutual benefit.",
    confidence: 91,
  },
]

export default function ComparisonPage() {
  const [activeTab, setActiveTab] = useState("leaderboard")

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "text-gray-600 bg-gray-100 dark:bg-gray-900/20"
      case "rare":
        return "text-blue-600 bg-blue-100 dark:bg-blue-900/20"
      case "epic":
        return "text-purple-600 bg-purple-100 dark:bg-purple-900/20"
      case "legendary":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20"
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900/20"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case "down":
        return <TrendingUp className="w-4 h-4 text-red-600 rotate-180" />
      default:
        return <div className="w-4 h-4" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5 p-6">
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
              <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">Comparison & Ranking</h1>
              <p className="text-muted-foreground font-source-sans mt-1">
                Compare your performance with peers and track your achievements
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-source-sans">
              <Trophy className="w-3 h-3 mr-1" />
              Rank #2
            </Badge>
            <Badge variant="outline" className="font-source-sans">
              <Star className="w-3 h-3 mr-1" />
              2,280 Points
            </Badge>
          </div>
        </div>

        {/* Current Rank Card */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-6">
              <div className="bg-primary/20 rounded-full p-4">
                <Medal className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-playfair text-2xl font-bold text-foreground mb-2">Current Ranking: #2</h3>
                <p className="font-source-sans text-muted-foreground mb-4">
                  You're in the top 5% of your class with a 3.8 GPA and 2,280 achievement points.
                </p>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold font-source-sans text-primary">3.8</p>
                    <p className="text-sm font-source-sans text-muted-foreground">GPA</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold font-source-sans text-accent">2,280</p>
                    <p className="text-sm font-source-sans text-muted-foreground">Points</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold font-source-sans text-green-600">+18%</p>
                    <p className="text-sm font-source-sans text-muted-foreground">Above Average</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="leaderboard" className="font-source-sans">
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="comparison" className="font-source-sans">
              Peer Comparison
            </TabsTrigger>
            <TabsTrigger value="achievements" className="font-source-sans">
              Achievements
            </TabsTrigger>
            <TabsTrigger value="insights" className="font-source-sans">
              AI Insights
            </TabsTrigger>
          </TabsList>

          <TabsContent value="leaderboard" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-primary" />
                  Class Leaderboard
                </CardTitle>
                <CardDescription className="font-source-sans">Top performers in your academic program</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboardData.map((student) => (
                    <div
                      key={student.rank}
                      className={`flex items-center gap-4 p-4 rounded-lg transition-colors ${
                        student.isCurrentUser
                          ? "bg-primary/10 border border-primary/20"
                          : "bg-muted/30 hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            student.rank === 1
                              ? "bg-yellow-500 text-white"
                              : student.rank === 2
                                ? "bg-gray-400 text-white"
                                : student.rank === 3
                                  ? "bg-amber-600 text-white"
                                  : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {student.rank === 1 ? <Crown className="w-4 h-4" /> : student.rank}
                        </div>
                        <Avatar className="w-10 h-10">
                          <AvatarImage src={student.avatar || "/placeholder.svg"} />
                          <AvatarFallback className="font-source-sans">
                            {student.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-source-sans font-semibold">
                            {student.name}
                            {student.isCurrentUser && (
                              <Badge variant="outline" className="ml-2 text-xs">
                                You
                              </Badge>
                            )}
                          </h3>
                          {getTrendIcon(student.trend)}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {student.badges.map((badge, index) => (
                            <Badge key={index} variant="secondary" className="text-xs font-source-sans">
                              {badge}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="font-source-sans font-bold text-lg">{student.gpa}</p>
                        <p className="font-source-sans text-sm text-muted-foreground">GPA</p>
                      </div>

                      <div className="text-right">
                        <p className="font-source-sans font-bold text-lg text-accent">{student.points}</p>
                        <p className="font-source-sans text-sm text-muted-foreground">Points</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl">Performance Radar</CardTitle>
                  <CardDescription className="font-source-sans">
                    Your performance vs class average and top performer
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={comparisonData}>
                        <PolarGrid stroke="hsl(var(--border))" />
                        <PolarAngleAxis
                          dataKey="subject"
                          tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                        />
                        <PolarRadiusAxis
                          angle={90}
                          domain={[0, 100]}
                          tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                        />
                        <Radar
                          name="You"
                          dataKey="you"
                          stroke="hsl(var(--primary))"
                          fill="hsl(var(--primary) / 0.2)"
                          strokeWidth={2}
                        />
                        <Radar
                          name="Class Average"
                          dataKey="classAverage"
                          stroke="hsl(var(--muted-foreground))"
                          fill="hsl(var(--muted-foreground) / 0.1)"
                          strokeWidth={1}
                          strokeDasharray="5 5"
                        />
                        <Radar
                          name="Top Performer"
                          dataKey="topPerformer"
                          stroke="hsl(var(--accent))"
                          fill="hsl(var(--accent) / 0.1)"
                          strokeWidth={2}
                          strokeDasharray="3 3"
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

              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl">Subject Comparison</CardTitle>
                  <CardDescription className="font-source-sans">Detailed subject-wise analysis</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis
                          dataKey="subject"
                          stroke="hsl(var(--muted-foreground))"
                          fontSize={10}
                          angle={-45}
                          textAnchor="end"
                          height={80}
                        />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Bar dataKey="you" fill="hsl(var(--primary))" name="Your Score" />
                        <Bar dataKey="classAverage" fill="hsl(var(--muted-foreground))" name="Class Average" />
                        <Bar dataKey="topPerformer" fill="hsl(var(--accent))" name="Top Score" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Performance Summary */}
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl">Performance Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="bg-green-100 dark:bg-green-900/20 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <TrendingUp className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-playfair text-lg font-semibold mb-2">Above Average</h3>
                    <p className="font-source-sans text-sm text-muted-foreground">
                      You're performing 18% above class average across all subjects
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-primary/10 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <Target className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-playfair text-lg font-semibold mb-2">Strong in CS</h3>
                    <p className="font-source-sans text-sm text-muted-foreground">
                      Computer Science is your strongest subject with 97% average
                    </p>
                  </div>
                  <div className="text-center">
                    <div className="bg-accent/10 rounded-full p-4 w-16 h-16 mx-auto mb-3 flex items-center justify-center">
                      <Zap className="w-8 h-8 text-accent" />
                    </div>
                    <h3 className="font-playfair text-lg font-semibold mb-2">Growth Potential</h3>
                    <p className="font-source-sans text-sm text-muted-foreground">
                      Focus on English for maximum ranking improvement
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid gap-6">
              {achievements.map((achievement) => {
                const IconComponent = achievement.icon
                return (
                  <Card
                    key={achievement.id}
                    className={`bg-card/80 backdrop-blur-sm ${
                      achievement.earned ? "border-primary/20" : "border-border"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className={`rounded-full p-3 ${achievement.earned ? "bg-primary/20" : "bg-muted/50"}`}>
                          <IconComponent
                            className={`w-6 h-6 ${achievement.earned ? "text-primary" : "text-muted-foreground"}`}
                          />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-playfair text-lg font-semibold">{achievement.title}</h3>
                            <Badge className={getRarityColor(achievement.rarity)}>{achievement.rarity}</Badge>
                            {achievement.earned && <CheckCircle className="w-5 h-5 text-green-600" />}
                          </div>
                          <p className="font-source-sans text-muted-foreground mb-3">{achievement.description}</p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Award className="w-4 h-4 text-accent" />
                              <span className="font-source-sans text-sm font-medium text-accent">
                                {achievement.points} points
                              </span>
                            </div>
                            {!achievement.earned && achievement.progress && (
                              <div className="flex items-center gap-2">
                                <Progress value={achievement.progress} className="w-24 h-2" />
                                <span className="font-source-sans text-sm text-muted-foreground">
                                  {achievement.progress}%
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid gap-6">
              {aiInsights.map((insight, index) => (
                <Card key={index} className="bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="font-playfair text-lg flex items-center gap-2">
                      <Brain className="w-5 h-5 text-primary" />
                      {insight.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="font-source-sans text-foreground">{insight.insight}</p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-source-sans text-muted-foreground">AI Confidence</span>
                        <span className="text-sm font-source-sans font-medium">{insight.confidence}%</span>
                      </div>
                      <Progress value={insight.confidence} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
