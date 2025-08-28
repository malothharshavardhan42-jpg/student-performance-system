"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  MessageSquare,
  Clock,
  Target,
  BookOpen,
  Lightbulb,
  Send,
  ArrowLeft,
  Sparkles,
  Calendar,
  Zap,
  CheckCircle,
  Star,
  Timer,
} from "lucide-react"
import Link from "next/link"

interface ChatMessage {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

const studySuggestions = [
  {
    id: 1,
    subject: "Mathematics",
    priority: "high",
    suggestion: "Focus on calculus integration techniques. Your recent quiz shows 15% improvement needed.",
    timeEstimate: "45 mins",
    difficulty: "Medium",
    resources: ["Khan Academy Calculus", "Practice Problems Set 3"],
  },
  {
    id: 2,
    subject: "Physics",
    priority: "medium",
    suggestion: "Review quantum mechanics fundamentals. Strong foundation will help with upcoming advanced topics.",
    timeEstimate: "30 mins",
    difficulty: "Hard",
    resources: ["Feynman Lectures", "Interactive Simulations"],
  },
  {
    id: 3,
    subject: "Chemistry",
    priority: "low",
    suggestion:
      "Practice organic chemistry nomenclature. You're performing well but consistency will boost confidence.",
    timeEstimate: "20 mins",
    difficulty: "Easy",
    resources: ["Nomenclature Flashcards", "Practice Quiz"],
  },
]

const timeManagementTips = [
  {
    id: 1,
    category: "Study Schedule",
    tip: "Your peak focus time is 10 AM - 12 PM. Schedule difficult subjects during this window.",
    impact: "High",
    implementation: "Block calendar for math and physics during morning hours",
  },
  {
    id: 2,
    category: "Break Optimization",
    tip: "Take 5-minute breaks every 25 minutes (Pomodoro). Your attention span data suggests this is optimal.",
    impact: "Medium",
    implementation: "Use timer app with 25/5 minute intervals",
  },
  {
    id: 3,
    category: "Review Strategy",
    tip: "Review notes within 24 hours for 90% retention. Your forgetting curve analysis shows this timing is crucial.",
    impact: "High",
    implementation: "Set daily review reminders in calendar",
  },
]

const aiInsights = [
  {
    title: "Learning Pattern Analysis",
    insight: "You learn 40% faster with visual aids. Consider mind maps and diagrams for complex topics.",
    confidence: 92,
    action: "Try visual learning tools",
  },
  {
    title: "Performance Prediction",
    insight: "Based on current trajectory, you'll achieve 3.9 GPA this semester with consistent effort.",
    confidence: 87,
    action: "Maintain current study habits",
  },
  {
    title: "Weakness Detection",
    insight: "Chemistry problem-solving speed is 25% below average. Focus on timed practice sessions.",
    confidence: 94,
    action: "Schedule timed practice",
  },
]

export default function AIInsightsPage() {
  const [activeTab, setActiveTab] = useState("suggestions")
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hello! I'm your AI study assistant. I can help you with study strategies, answer questions about your performance, or provide personalized recommendations. What would you like to know?",
      timestamp: new Date(),
    },
  ])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: newMessage,
      timestamp: new Date(),
    }

    setChatMessages((prev) => [...prev, userMessage])
    setNewMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponses = [
        "Based on your recent performance data, I recommend focusing on practice problems for the areas where you scored below 85%. This targeted approach will help improve your overall understanding.",
        "Your study pattern shows you're most productive in the morning. I suggest scheduling your most challenging subjects between 9-11 AM for optimal learning.",
        "I notice you've been consistent with your study schedule. Keep it up! Your performance has improved by 12% over the last month.",
        "For your upcoming chemistry exam, I recommend reviewing molecular structures and practicing nomenclature. Your quiz results show this is an area for improvement.",
        "Your learning style analysis indicates you retain information better with visual aids. Try creating mind maps for complex topics.",
      ]

      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)]

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: randomResponse,
        timestamp: new Date(),
      }

      setChatMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "text-red-600 bg-red-100 dark:bg-red-900/20"
      case "medium":
        return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/20"
      case "low":
        return "text-green-600 bg-green-100 dark:bg-green-900/20"
      default:
        return "text-gray-600 bg-gray-100 dark:bg-gray-900/20"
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
              <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">
                AI Insights & Recommendations
              </h1>
              <p className="text-muted-foreground font-source-sans mt-1">
                Personalized AI-powered study guidance and intelligent recommendations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-source-sans">
              <Brain className="w-3 h-3 mr-1" />
              AI Powered
            </Badge>
            <Badge variant="outline" className="font-source-sans">
              <Sparkles className="w-3 h-3 mr-1" />
              Personalized
            </Badge>
          </div>
        </div>

        {/* AI Status Card */}
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-primary/20 rounded-full p-3">
                <Brain className="w-8 h-8 text-primary animate-pulse" />
              </div>
              <div className="flex-1">
                <h3 className="font-playfair text-xl font-semibold text-foreground mb-2">AI Analysis Complete</h3>
                <p className="font-source-sans text-muted-foreground mb-3">
                  Your learning patterns have been analyzed. Here are your personalized insights and recommendations.
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-source-sans text-green-600">Performance Analysis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-source-sans text-green-600">Learning Style Detection</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-source-sans text-green-600">Predictive Modeling</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="suggestions" className="font-source-sans">
              Study Suggestions
            </TabsTrigger>
            <TabsTrigger value="time-management" className="font-source-sans">
              Time Management
            </TabsTrigger>
            <TabsTrigger value="insights" className="font-source-sans">
              AI Insights
            </TabsTrigger>
            <TabsTrigger value="chatbot" className="font-source-sans">
              AI Assistant
            </TabsTrigger>
          </TabsList>

          <TabsContent value="suggestions" className="space-y-6">
            <div className="grid gap-6">
              {studySuggestions.map((suggestion) => (
                <Card key={suggestion.id} className="bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-playfair text-lg flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        {suggestion.subject}
                      </CardTitle>
                      <Badge className={getPriorityColor(suggestion.priority)}>{suggestion.priority} priority</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="font-source-sans text-foreground">{suggestion.suggestion}</p>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span className="font-source-sans">{suggestion.timeEstimate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Target className="w-4 h-4" />
                        <span className="font-source-sans">{suggestion.difficulty}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-sm font-source-sans font-medium text-foreground">Recommended Resources:</p>
                      <div className="flex flex-wrap gap-2">
                        {suggestion.resources.map((resource, index) => (
                          <Badge key={index} variant="outline" className="font-source-sans text-xs">
                            {resource}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full font-source-sans">
                      <Lightbulb className="w-4 h-4 mr-2" />
                      Start Studying
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="time-management" className="space-y-6">
            <div className="grid gap-6">
              {timeManagementTips.map((tip) => (
                <Card key={tip.id} className="bg-card/80 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="font-playfair text-lg flex items-center gap-2">
                      <Timer className="w-5 h-5 text-accent" />
                      {tip.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="font-source-sans text-foreground">{tip.tip}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-source-sans text-muted-foreground">Impact:</span>
                        <Badge
                          variant={tip.impact === "High" ? "default" : "secondary"}
                          className="font-source-sans text-xs"
                        >
                          {tip.impact}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-1">
                        <Zap className="w-4 h-4 text-accent" />
                        <span className="text-sm font-source-sans text-accent">AI Recommended</span>
                      </div>
                    </div>

                    <div className="bg-muted/50 rounded-lg p-4">
                      <p className="text-sm font-source-sans font-medium text-foreground mb-2">Implementation:</p>
                      <p className="text-sm font-source-sans text-muted-foreground">{tip.implementation}</p>
                    </div>

                    <Button variant="outline" className="w-full font-source-sans bg-transparent">
                      <Calendar className="w-4 h-4 mr-2" />
                      Add to Schedule
                    </Button>
                  </CardContent>
                </Card>
              ))}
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

                    <Button className="w-full font-source-sans">
                      <Star className="w-4 h-4 mr-2" />
                      {insight.action}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="chatbot" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm h-[600px] flex flex-col">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" />
                  AI Study Assistant
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Ask questions about your performance, get study tips, or request personalized recommendations
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <ScrollArea className="flex-1 pr-4">
                  <div className="space-y-4">
                    {chatMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-lg p-3 ${
                            message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                          }`}
                        >
                          <p className="font-source-sans text-sm">{message.content}</p>
                          <p className="text-xs opacity-70 mt-1 font-source-sans">
                            {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                          </p>
                        </div>
                      </div>
                    ))}
                    {isTyping && (
                      <div className="flex justify-start">
                        <div className="bg-muted text-foreground rounded-lg p-3">
                          <div className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-100" />
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce delay-200" />
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                <div className="flex items-center gap-2 mt-4">
                  <Input
                    placeholder="Ask me anything about your studies..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="font-source-sans"
                  />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim() || isTyping}>
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
