import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SkillDNAWidget } from "@/components/dashboard/SkillDNAWidget";
import { JobTrendsWidget } from "@/components/dashboard/JobTrendsWidget";
import { 
  Compass, 
  Target, 
  Folder, 
  Users, 
  MessageSquare,
  Zap,
  Calendar,
  Award,
  TrendingUp,
  ChevronRight,
  Flame
} from "lucide-react";
import heroImage from "@/assets/hero-career.jpg";

interface DashboardProps {
  user?: {
    name: string;
    xp: number;
    level: number;
    streak: number;
    projects: number;
    readinessScore: number;
  };
}

export default function Dashboard({ 
  user = { 
    name: "Aman", 
    xp: 1340, 
    level: 4, 
    streak: 7, 
    projects: 2, 
    readinessScore: 70 
  } 
}: DashboardProps) {
  const navigate = useNavigate();
  const [skillRatings, setSkillRatings] = React.useState<Record<string, number>>({});

  const handleSkillRating = (skill: string, rating: number) => {
    setSkillRatings(prev => ({ ...prev, [skill]: rating }));
  };

  const handleCompleteAssessment = () => {
    const totalSkills = Object.keys(skillRatings).length;
    if (totalSkills < 3) {
      alert("Please rate at least 3 skills to complete the assessment.");
      return;
    }
    
    // Simulate processing assessment
    const avgRating = Object.values(skillRatings).reduce((sum, rating) => sum + rating, 0) / totalSkills;
    alert(`Assessment completed! Your average skill level: ${avgRating.toFixed(1)}/5. Your Skill DNA has been updated.`);
    
    // Reset ratings and close modal
    setSkillRatings({});
  };
  const quickActions = [
    {
      title: "Discover Careers",
      description: "Find roles that match your Skill DNA",
      icon: Compass,
      href: "/careers",
      gradient: "from-primary to-primary-dark"
    },
    {
      title: "Build Skills",
      description: "Follow personalized roadmaps",
      icon: Target,
      href: "/skills",
      gradient: "from-chart-2 to-success"
    },
    {
      title: "Create Projects",
      description: "Build portfolio with micro-projects",
      icon: Folder,
      href: "/projects",
      gradient: "from-chart-3 to-warning"
    },
    {
      title: "Find Mentors",
      description: "Connect with industry experts",
      icon: Users,
      href: "/mentors",
      gradient: "from-chart-4 to-chart-5"
    }
  ];

  const recentActivities = [
    {
      type: "project",
      title: "Completed SQL Analysis Project",
      time: "2 hours ago",
      xp: 50,
      icon: Award
    },
    {
      type: "assessment",
      title: "Skill DNA Updated",
      time: "1 day ago",
      xp: 25,
      icon: TrendingUp
    },
    {
      type: "mentor",
      title: "Session with Sarah Johnson",
      time: "2 days ago",
      xp: 30,
      icon: Users
    }
  ];

  const upcomingTasks = [
    {
      title: "Complete Python Basics Course",
      dueDate: "Tomorrow",
      priority: "high",
      xpReward: 75
    },
    {
      title: "Review Data Visualization Project",
      dueDate: "This Week",
      priority: "medium",
      xpReward: 40
    },
    {
      title: "Schedule Mentor Meeting",
      dueDate: "Next Week",
      priority: "low",
      xpReward: 20
    }
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-primary-dark to-navy">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        ></div>
        <div className="relative z-10 p-8 text-white">
          <div className="max-w-2xl">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-lg text-white/90 mb-6">
              Ready to advance your career? Your personalized learning journey continues here.
            </p>
            <div className="flex items-center space-x-6 mb-6">
              <div className="flex items-center space-x-2">
                <Flame className="w-5 h-5 text-orange-300" />
                <span className="font-medium">{user.streak} day streak</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="w-5 h-5 text-yellow-300" />
                <span className="font-medium">{user.xp} XP</span>
              </div>
              <div className="flex items-center space-x-2">
                <Award className="w-5 h-5 text-blue-300" />
                <span className="font-medium">Level {user.level}</span>
              </div>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                  Take Quick Assessment
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Quick Skill Assessment</DialogTitle>
                  <DialogDescription>
                    Complete this 5-minute assessment to update your Skill DNA and get personalized career recommendations.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Rate your proficiency in these skills:</h3>
                    {["Excel", "SQL", "Python", "Data Visualization", "Statistics"].map((skill) => (
                      <div key={skill} className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="font-medium">{skill}</span>
                        <div className="flex space-x-2">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <button
                              key={level}
                              onClick={() => handleSkillRating(skill, level)}
                              className={`w-8 h-8 rounded-full border-2 transition-colors ${
                                skillRatings[skill] === level
                                  ? "bg-primary text-white border-primary"
                                  : "border-primary/20 hover:bg-primary hover:text-white"
                              }`}
                            >
                              {level}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-end space-x-3">
                    <DialogTrigger asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogTrigger>
                    <Button onClick={handleCompleteAssessment}>Complete Assessment</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{user.readinessScore}%</div>
                <div className="text-sm text-muted-foreground">Career Ready</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                <Folder className="w-5 h-5 text-chart-2" />
              </div>
              <div>
                <div className="text-2xl font-bold">{user.projects}</div>
                <div className="text-sm text-muted-foreground">Projects Done</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-chart-3" />
              </div>
              <div>
                <div className="text-2xl font-bold">3</div>
                <div className="text-sm text-muted-foreground">Mentors</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-4/10 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-chart-4" />
              </div>
              <div>
                <div className="text-2xl font-bold">12</div>
                <div className="text-sm text-muted-foreground">Community Posts</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Skill DNA & Job Trends */}
        <div className="lg:col-span-2 space-y-6">
          <SkillDNAWidget />
          <JobTrendsWidget />
        </div>

        {/* Right Column - Activities & Tasks */}
        <div className="space-y-6">
          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <activity.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium">{activity.title}</div>
                    <div className="text-xs text-muted-foreground">{activity.time}</div>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    +{activity.xp} XP
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Tasks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingTasks.map((task, index) => (
                <div key={index} className="p-3 border border-border rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-sm font-medium">{task.title}</div>
                    <Badge 
                      variant={task.priority === "high" ? "destructive" : task.priority === "medium" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {task.priority}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{task.dueDate}</span>
                    </div>
                    <div className="text-primary font-medium">+{task.xpReward} XP</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickActions.map((action, index) => (
          <Card 
            key={index} 
            className="hover-lift cursor-pointer group"
            onClick={() => navigate(action.href)}
          >
            <CardContent className="p-6">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`w-10 h-10 bg-gradient-to-br ${action.gradient} rounded-lg flex items-center justify-center`}>
                  <action.icon className="w-5 h-5 text-white" />
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-semibold mb-1">{action.title}</h3>
              <p className="text-sm text-muted-foreground">{action.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}