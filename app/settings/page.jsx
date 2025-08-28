"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Settings,
  User,
  Bell,
  Palette,
  Shield,
  Brain,
  Camera,
  Upload,
  ArrowLeft,
  Moon,
  Sun,
  Monitor,
  Smartphone,
  Mail,
  Zap,
} from "lucide-react"
import Link from "next/link"
import { useTheme } from "next-themes"

const skillOptions = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Computer Science",
  "English",
  "Statistics",
  "Research",
  "Problem Solving",
  "Critical Thinking",
  "Team Collaboration",
]

const notificationTypes = [
  {
    id: "assignments",
    title: "Assignment Reminders",
    description: "Get notified about upcoming assignment deadlines",
    enabled: true,
  },
  {
    id: "grades",
    title: "Grade Updates",
    description: "Receive notifications when new grades are posted",
    enabled: true,
  },
  {
    id: "attendance",
    title: "Attendance Alerts",
    description: "AI-powered low attendance warnings",
    enabled: true,
  },
  {
    id: "ai-insights",
    title: "AI Insights",
    description: "Personalized study recommendations and insights",
    enabled: true,
  },
  {
    id: "achievements",
    title: "Achievement Unlocked",
    description: "Celebrate your academic milestones",
    enabled: true,
  },
  {
    id: "study-reminders",
    title: "Smart Study Reminders",
    description: "AI-optimized study session reminders",
    enabled: false,
  },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile")
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@university.edu",
    bio: "Computer Science student passionate about AI and machine learning. Always eager to learn and collaborate on innovative projects.",
    skills: ["Computer Science", "Mathematics", "Problem Solving"],
    coverImage: null as string | null,
    profileImage: null as string | null,
  })
  const [notifications, setNotifications] = useState(notificationTypes)
  const { theme, setTheme } = useTheme()

  const handleProfileUpdate = (field: string, value: any) => {
    setProfileData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNotificationToggle = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, enabled: !notif.enabled } : notif)))
  }

  const handleImageUpload = (type: "profile" | "cover", event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string
        if (type === "profile") {
          handleProfileUpdate("profileImage", imageUrl)
        } else {
          handleProfileUpdate("coverImage", imageUrl)
        }
      }
      reader.readAsDataURL(file)
    }
  }

  const addSkill = (skill: string) => {
    if (!profileData.skills.includes(skill)) {
      handleProfileUpdate("skills", [...profileData.skills, skill])
    }
  }

  const removeSkill = (skill: string) => {
    handleProfileUpdate(
      "skills",
      profileData.skills.filter((s) => s !== skill),
    )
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
              <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-foreground">Settings & Profile</h1>
              <p className="text-muted-foreground font-source-sans mt-1">
                Customize your profile and manage your preferences
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="outline" className="font-source-sans">
              <Brain className="w-3 h-3 mr-1" />
              AI Personalization
            </Badge>
            <Badge variant="outline" className="font-source-sans">
              <Shield className="w-3 h-3 mr-1" />
              Privacy Protected
            </Badge>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4">
            <TabsTrigger value="profile" className="font-source-sans">
              Profile
            </TabsTrigger>
            <TabsTrigger value="appearance" className="font-source-sans">
              Appearance
            </TabsTrigger>
            <TabsTrigger value="notifications" className="font-source-sans">
              Notifications
            </TabsTrigger>
            <TabsTrigger value="privacy" className="font-source-sans">
              Privacy
            </TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            {/* Cover Photo */}
            <Card className="bg-card/80 backdrop-blur-sm overflow-hidden">
              <div className="relative h-48 bg-gradient-to-r from-primary/20 to-accent/20">
                {profileData.coverImage && (
                  <img
                    src={profileData.coverImage || "/placeholder.svg"}
                    alt="Cover"
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute bottom-4 right-4">
                  <label htmlFor="cover-upload" className="cursor-pointer">
                    <Button size="sm" className="font-source-sans">
                      <Camera className="w-4 h-4 mr-2" />
                      Change Cover
                    </Button>
                  </label>
                  <input
                    id="cover-upload"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload("cover", e)}
                    className="hidden"
                  />
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <div className="relative -mt-16">
                    <Avatar className="w-24 h-24 border-4 border-card">
                      <AvatarImage src={profileData.profileImage || "/placeholder.svg"} />
                      <AvatarFallback className="bg-primary/10 text-primary text-2xl font-source-sans">
                        {profileData.firstName[0]}
                        {profileData.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <label
                      htmlFor="profile-upload"
                      className="absolute -bottom-2 -right-2 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer hover:bg-primary/90 transition-colors"
                    >
                      <Camera className="w-4 h-4" />
                    </label>
                    <input
                      id="profile-upload"
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload("profile", e)}
                      className="hidden"
                    />
                  </div>
                  <div className="flex-1 pt-8">
                    <h2 className="font-playfair text-2xl font-bold text-foreground mb-2">
                      {profileData.firstName} {profileData.lastName}
                    </h2>
                    <p className="font-source-sans text-muted-foreground mb-4">{profileData.email}</p>
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="font-source-sans">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Profile Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="font-source-sans">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) => handleProfileUpdate("firstName", e.target.value)}
                        className="font-source-sans"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="font-source-sans">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) => handleProfileUpdate("lastName", e.target.value)}
                        className="font-source-sans"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-source-sans">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => handleProfileUpdate("email", e.target.value)}
                      className="font-source-sans"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio" className="font-source-sans">
                      Bio
                    </Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => handleProfileUpdate("bio", e.target.value)}
                      className="font-source-sans min-h-[100px]"
                      placeholder="Tell us about yourself..."
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl">Skills & Interests</CardTitle>
                  <CardDescription className="font-source-sans">
                    Add skills to help AI provide better recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="font-source-sans">Add Skill</Label>
                    <Select onValueChange={addSkill}>
                      <SelectTrigger className="font-source-sans">
                        <SelectValue placeholder="Select a skill to add" />
                      </SelectTrigger>
                      <SelectContent>
                        {skillOptions
                          .filter((skill) => !profileData.skills.includes(skill))
                          .map((skill) => (
                            <SelectItem key={skill} value={skill}>
                              {skill}
                            </SelectItem>
                          ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-source-sans">Current Skills</Label>
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.map((skill, index) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="font-source-sans cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                          onClick={() => removeSkill(skill)}
                        >
                          {skill} ×
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end">
              <Button className="font-source-sans">
                <Upload className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="appearance" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <Palette className="w-5 h-5 text-primary" />
                  Theme Preferences
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Customize the appearance of your dashboard
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <Label className="font-source-sans text-base font-medium">Color Theme</Label>
                  <div className="grid grid-cols-3 gap-4">
                    <Card
                      className={`cursor-pointer transition-colors ${
                        theme === "light" ? "border-primary bg-primary/5" : "border-border"
                      }`}
                      onClick={() => setTheme("light")}
                    >
                      <CardContent className="p-4 text-center">
                        <Sun className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                        <p className="font-source-sans font-medium">Light</p>
                      </CardContent>
                    </Card>
                    <Card
                      className={`cursor-pointer transition-colors ${
                        theme === "dark" ? "border-primary bg-primary/5" : "border-border"
                      }`}
                      onClick={() => setTheme("dark")}
                    >
                      <CardContent className="p-4 text-center">
                        <Moon className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                        <p className="font-source-sans font-medium">Dark</p>
                      </CardContent>
                    </Card>
                    <Card
                      className={`cursor-pointer transition-colors ${
                        theme === "system" ? "border-primary bg-primary/5" : "border-border"
                      }`}
                      onClick={() => setTheme("system")}
                    >
                      <CardContent className="p-4 text-center">
                        <Monitor className="w-8 h-8 mx-auto mb-2 text-gray-500" />
                        <p className="font-source-sans font-medium">System</p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                <div className="space-y-4">
                  <Label className="font-source-sans text-base font-medium">Display Options</Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-source-sans font-medium">Compact Mode</p>
                        <p className="font-source-sans text-sm text-muted-foreground">
                          Reduce spacing for more content
                        </p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-source-sans font-medium">Animations</p>
                        <p className="font-source-sans text-sm text-muted-foreground">
                          Enable smooth transitions and effects
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-source-sans font-medium">High Contrast</p>
                        <p className="font-source-sans text-sm text-muted-foreground">
                          Improve accessibility with higher contrast
                        </p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  Notification Preferences
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Control how and when you receive notifications
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  {notifications.map((notification) => (
                    <div key={notification.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-source-sans font-medium">{notification.title}</h3>
                          {notification.id === "ai-insights" && (
                            <Badge variant="outline" className="text-xs">
                              <Brain className="w-3 h-3 mr-1" />
                              AI
                            </Badge>
                          )}
                        </div>
                        <p className="font-source-sans text-sm text-muted-foreground">{notification.description}</p>
                      </div>
                      <Switch
                        checked={notification.enabled}
                        onCheckedChange={() => handleNotificationToggle(notification.id)}
                      />
                    </div>
                  ))}
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <Label className="font-source-sans text-base font-medium">Delivery Methods</Label>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-source-sans font-medium">Email Notifications</p>
                          <p className="font-source-sans text-sm text-muted-foreground">
                            Receive notifications via email
                          </p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-5 h-5 text-muted-foreground" />
                        <div>
                          <p className="font-source-sans font-medium">Push Notifications</p>
                          <p className="font-source-sans text-sm text-muted-foreground">
                            Get instant notifications on your device
                          </p>
                        </div>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <Card className="bg-gradient-to-r from-accent/10 to-primary/10 border-accent/20">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <Zap className="w-5 h-5 text-accent" />
                      <div>
                        <h3 className="font-source-sans font-medium text-foreground">AI Smart Reminders</h3>
                        <p className="font-source-sans text-sm text-muted-foreground">
                          Let AI optimize your notification timing based on your study patterns
                        </p>
                      </div>
                      <Switch />
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="privacy" className="space-y-6">
            <Card className="bg-card/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="font-playfair text-xl flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  Privacy & Security
                </CardTitle>
                <CardDescription className="font-source-sans">
                  Manage your data privacy and security settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div>
                      <h3 className="font-source-sans font-medium">Profile Visibility</h3>
                      <p className="font-source-sans text-sm text-muted-foreground">
                        Control who can see your profile information
                      </p>
                    </div>
                    <Select defaultValue="classmates">
                      <SelectTrigger className="w-40 font-source-sans">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="classmates">Classmates Only</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div>
                      <h3 className="font-source-sans font-medium">Performance Data Sharing</h3>
                      <p className="font-source-sans text-sm text-muted-foreground">
                        Allow anonymous data sharing for AI improvements
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div>
                      <h3 className="font-source-sans font-medium">AI Personalization</h3>
                      <p className="font-source-sans text-sm text-muted-foreground">
                        Use your data to provide personalized recommendations
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <div>
                      <h3 className="font-source-sans font-medium">Activity Tracking</h3>
                      <p className="font-source-sans text-sm text-muted-foreground">
                        Track your study patterns for better insights
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-border">
                  <Label className="font-source-sans text-base font-medium">Data Management</Label>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full font-source-sans justify-start bg-transparent">
                      <Download className="w-4 h-4 mr-2" />
                      Download My Data
                    </Button>
                    <Button variant="outline" className="w-full font-source-sans justify-start bg-transparent">
                      <Settings className="w-4 h-4 mr-2" />
                      Manage Data Preferences
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full font-source-sans justify-start bg-transparent text-destructive hover:text-destructive"
                    >
                      <Shield className="w-4 h-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
