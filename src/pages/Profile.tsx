import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { 
  User, 
  Award, 
  Target, 
  Calendar,
  MapPin,
  Mail,
  Linkedin,
  Github,
  Edit,
  Download,
  Share,
  CheckCircle,
  Clock,
  TrendingUp,
  Briefcase
} from "lucide-react";

const userData = {
  name: "Aman Kumar",
  title: "Aspiring Data Analyst",
  location: "Bangalore, India",
  email: "aman.kumar@email.com",
  joinDate: "January 2024",
  level: 4,
  xp: 1340,
  nextLevelXP: 1500,
  readinessScore: 70,
  avatar: null
};

const readinessData = [
  { name: "Technical Skills", value: 75, color: "hsl(var(--primary))" },
  { name: "Soft Skills", value: 68, color: "hsl(var(--chart-2))" },
  { name: "Experience", value: 45, color: "hsl(var(--chart-3))" },
  { name: "Certifications", value: 80, color: "hsl(var(--chart-4))" }
];

const achievements = [
  {
    id: "first-project",
    title: "First Project Completed",
    description: "Completed your first micro-project",
    date: "2024-01-20",
    xp: 100,
    rarity: "Common"
  },
  {
    id: "sql-master",
    title: "SQL Master",
    description: "Achieved 80% proficiency in SQL",
    date: "2024-02-10",
    xp: 150,
    rarity: "Rare"
  },
  {
    id: "mentor-connect",
    title: "Mentor Connection",
    description: "Had your first mentor session",
    date: "2024-02-15",
    xp: 75,
    rarity: "Common"
  }
];

const skillProgress = [
  { skill: "SQL", current: 78, target: 90, progress: 87 },
  { skill: "Excel", current: 85, target: 90, progress: 94 },
  { skill: "Python", current: 65, target: 80, progress: 81 },
  { skill: "Statistics", current: 70, target: 85, progress: 82 },
  { skill: "Data Visualization", current: 72, target: 85, progress: 85 }
];

const careerGoals = [
  {
    role: "Data Analyst",
    readiness: 70,
    timeline: "6 months",
    priority: "Primary"
  },
  {
    role: "Business Analyst",
    readiness: 55,
    timeline: "9 months",
    priority: "Secondary"
  }
];

export default function Profile() {
  const completionRate = (userData.xp / userData.nextLevelXP) * 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Share className="w-4 h-4 mr-2" />
            Share Profile
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Resume
          </Button>
          <Button size="sm">
            <Edit className="w-4 h-4 mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile Info */}
        <div className="space-y-6">
          {/* Basic Info */}
          <Card>
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src={userData.avatar || undefined} />
                  <AvatarFallback className="bg-primary text-primary-foreground text-xl">
                    {userData.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-bold">{userData.name}</h2>
                <p className="text-muted-foreground">{userData.title}</p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{userData.location}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{userData.email}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <span>Joined {userData.joinDate}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Level {userData.level}</span>
                  <span className="text-xs text-muted-foreground">
                    {userData.xp} / {userData.nextLevelXP} XP
                  </span>
                </div>
                <Progress value={completionRate} className="h-2" />
                <p className="text-xs text-muted-foreground mt-1">
                  {userData.nextLevelXP - userData.xp} XP until next level
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Readiness Score */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Target className="w-5 h-5 text-primary" />
                <span>Career Readiness</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className="text-3xl font-bold text-primary">{userData.readinessScore}%</div>
                <p className="text-sm text-muted-foreground">Overall Readiness</p>
              </div>

              <div className="space-y-3">
                {readinessData.map((item) => (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{item.name}</span>
                      <span className="font-medium">{item.value}%</span>
                    </div>
                    <Progress value={item.value} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Achievements */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center space-x-2">
                <Award className="w-5 h-5 text-chart-3" />
                <span>Recent Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {achievements.slice(0, 3).map((achievement) => (
                <div key={achievement.id} className="flex items-start space-x-3 p-2 bg-muted/30 rounded-lg">
                  <div className="w-8 h-8 bg-chart-3/10 rounded-lg flex items-center justify-center">
                    <Award className="w-4 h-4 text-chart-3" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{achievement.title}</div>
                    <div className="text-xs text-muted-foreground">{achievement.description}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="outline" className="text-xs">
                        +{achievement.xp} XP
                      </Badge>
                      <span className="text-xs text-muted-foreground">{achievement.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Detailed Info */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="skills" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="skills">Skills</TabsTrigger>
              <TabsTrigger value="projects">Projects</TabsTrigger>
              <TabsTrigger value="goals">Goals</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            {/* Skills Tab */}
            <TabsContent value="skills" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Skill Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {skillProgress.map((skill) => (
                    <div key={skill.skill} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{skill.skill}</span>
                        <div className="text-sm text-muted-foreground">
                          {skill.current}% / {skill.target}%
                        </div>
                      </div>
                      <div className="relative">
                        <Progress value={skill.progress} className="h-2" />
                        <div 
                          className="absolute top-0 h-2 w-1 bg-chart-2 rounded-full"
                          style={{ left: `${(skill.target / 100) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Skill Recommendations</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { skill: "Python", gap: 15, action: "Complete Python for Data Analysis", priority: "High" },
                    { skill: "Tableau", gap: 20, action: "Build 3 visualization projects", priority: "Medium" },
                    { skill: "Statistics", gap: 15, action: "Take advanced statistics course", priority: "Medium" }
                  ].map((rec, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-border rounded-lg">
                      <div>
                        <div className="font-medium">{rec.skill}</div>
                        <div className="text-sm text-muted-foreground">{rec.action}</div>
                      </div>
                      <div className="text-right">
                        <Badge variant={rec.priority === "High" ? "destructive" : "secondary"}>
                          {rec.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Projects Tab */}
            <TabsContent value="projects" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Project Portfolio</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    {
                      title: "Customer Segmentation Analysis",
                      description: "Analyzed e-commerce customer data to identify key segments",
                      status: "Completed",
                      rating: 4.5,
                      skills: ["SQL", "Excel", "Statistics"]
                    },
                    {
                      title: "Sales Performance Dashboard",
                      description: "Interactive dashboard showing key sales metrics",
                      status: "In Progress",
                      rating: null,
                      skills: ["Tableau", "SQL", "Data Visualization"]
                    }
                  ].map((project, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium">{project.title}</h3>
                        <Badge variant={project.status === "Completed" ? "default" : "secondary"}>
                          {project.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {project.skills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        {project.rating && (
                          <div className="flex items-center space-x-1">
                            <Award className="w-4 h-4 text-yellow-500" />
                            <span className="text-sm font-medium">{project.rating}/5</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Goals Tab */}
            <TabsContent value="goals" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Career Goals</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {careerGoals.map((goal, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-medium">{goal.role}</h3>
                        <Badge variant={goal.priority === "Primary" ? "default" : "secondary"}>
                          {goal.priority}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Readiness</span>
                          <span className="font-medium">{goal.readiness}%</span>
                        </div>
                        <Progress value={goal.readiness} className="h-2" />
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Target timeline: {goal.timeline}</span>
                          <span>{100 - goal.readiness}% remaining</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Next Steps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {[
                    { task: "Complete Python fundamentals course", xp: 120, priority: "High" },
                    { task: "Build portfolio project with real dataset", xp: 200, priority: "High" },
                    { task: "Schedule mentor session for career guidance", xp: 50, priority: "Medium" }
                  ].map((step, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm">{step.task}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">
                          +{step.xp} XP
                        </Badge>
                        <Badge variant={step.priority === "High" ? "destructive" : "secondary"} className="text-xs">
                          {step.priority}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold">24</div>
                        <div className="text-sm text-muted-foreground">Learning Hours</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                        <Briefcase className="w-5 h-5 text-chart-2" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold">7</div>
                        <div className="text-sm text-muted-foreground">Day Streak</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                        <Award className="w-5 h-5 text-chart-3" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold">3</div>
                        <div className="text-sm text-muted-foreground">Achievements</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Activity Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>Learning Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Activity charts coming soon</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}