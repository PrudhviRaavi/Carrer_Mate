import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Dna, 
  Target, 
  BookOpen, 
  Award, 
  Clock, 
  TrendingUp,
  CheckCircle,
  Circle,
  Play,
  BarChart3
} from "lucide-react";

const skillData = [
  {
    name: "Data Analysis",
    current: 85,
    target: 95,
    marketDemand: 92,
    category: "Technical",
    progress: "Advanced",
    timeToTarget: "2 months",
    courses: 3,
    projects: 2,
    certifications: 1
  },
  {
    name: "SQL",
    current: 78,
    target: 90,
    marketDemand: 88,
    category: "Technical",
    progress: "Intermediate",
    timeToTarget: "1 month",
    courses: 2,
    projects: 3,
    certifications: 0
  },
  {
    name: "Python",
    current: 65,
    target: 85,
    marketDemand: 90,
    category: "Programming",
    progress: "Intermediate",
    timeToTarget: "3 months",
    courses: 1,
    projects: 1,
    certifications: 0
  },
  {
    name: "Statistics",
    current: 70,
    target: 80,
    marketDemand: 85,
    category: "Technical",
    progress: "Intermediate",
    timeToTarget: "2 months",
    courses: 2,
    projects: 1,
    certifications: 1
  },
  {
    name: "Communication",
    current: 82,
    target: 90,
    marketDemand: 75,
    category: "Soft Skills",
    progress: "Advanced",
    timeToTarget: "1 month",
    courses: 1,
    projects: 0,
    certifications: 0
  },
  {
    name: "Project Management",
    current: 60,
    target: 75,
    marketDemand: 80,
    category: "Management",
    progress: "Beginner",
    timeToTarget: "4 months",
    courses: 0,
    projects: 0,
    certifications: 0
  }
];

const roadmapData = [
  {
    id: 1,
    title: "SQL Fundamentals",
    type: "Course",
    duration: "2 weeks",
    status: "completed",
    xp: 100,
    description: "Master basic SQL queries, joins, and data manipulation"
  },
  {
    id: 2,
    title: "Customer Segmentation Analysis",
    type: "Project",
    duration: "1 week",
    status: "completed",
    xp: 150,
    description: "Analyze customer data to identify key segments"
  },
  {
    id: 3,
    title: "Advanced SQL Techniques",
    type: "Course",
    duration: "3 weeks",
    status: "in-progress",
    xp: 120,
    description: "Window functions, CTEs, and performance optimization"
  },
  {
    id: 4,
    title: "Sales Performance Dashboard",
    type: "Project",
    duration: "2 weeks",
    status: "upcoming",
    xp: 200,
    description: "Build an interactive dashboard using SQL and visualization tools"
  },
  {
    id: 5,
    title: "SQL Certification",
    type: "Certification",
    duration: "1 day",
    status: "upcoming",
    xp: 250,
    description: "Official SQL certification exam"
  }
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("dna");

  const categories = ["all", "Technical", "Programming", "Soft Skills", "Management"];
  
  const filteredSkills = selectedCategory === "all" 
    ? skillData 
    : skillData.filter(skill => skill.category === selectedCategory);

  const getProgressColor = (current: number, target: number) => {
    const percentage = (current / target) * 100;
    if (percentage >= 90) return "bg-success";
    if (percentage >= 70) return "bg-primary";
    if (percentage >= 50) return "bg-warning";
    return "bg-destructive";
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return CheckCircle;
      case "in-progress": return Play;
      case "upcoming": return Circle;
      default: return Circle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-success";
      case "in-progress": return "text-primary";
      case "upcoming": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Skills & Roadmaps</h1>
          <p className="text-muted-foreground mt-1">
            Track your skill development and follow personalized learning paths
          </p>
        </div>
        <Button className="flex items-center space-x-2">
          <Target className="w-4 h-4" />
          <span>Take Assessment</span>
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="dna" className="flex items-center space-x-2">
            <Dna className="w-4 h-4" />
            <span>Skill DNA</span>
          </TabsTrigger>
          <TabsTrigger value="roadmap" className="flex items-center space-x-2">
            <Target className="w-4 h-4" />
            <span>Roadmap</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <BarChart3 className="w-4 h-4" />
            <span>Analytics</span>
          </TabsTrigger>
        </TabsList>

        {/* Skill DNA Tab */}
        <TabsContent value="dna" className="space-y-6">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill, index) => (
              <Card key={skill.name} className="hover-lift">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{skill.name}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {skill.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress Visualization */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Current Level</span>
                      <span className="font-medium">{skill.current}%</span>
                    </div>
                    <div className="relative">
                      <Progress value={skill.current} className="h-2" />
                      <div 
                        className="absolute top-0 h-2 w-1 bg-chart-2 rounded-full"
                        style={{ left: `${skill.target}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Target: {skill.target}%</span>
                      <span>Market: {skill.marketDemand}%</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{skill.courses}</div>
                      <div className="text-xs text-muted-foreground">Courses</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{skill.projects}</div>
                      <div className="text-xs text-muted-foreground">Projects</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{skill.certifications}</div>
                      <div className="text-xs text-muted-foreground">Certs</div>
                    </div>
                  </div>

                  {/* Time to Target */}
                  <div className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Time to target</span>
                    </div>
                    <span className="text-sm font-medium">{skill.timeToTarget}</span>
                  </div>

                  {/* Action Button */}
                  <Button 
                    size="sm" 
                    className="w-full"
                    variant={skill.current < skill.target ? "default" : "outline"}
                  >
                    {skill.current < skill.target ? "Continue Learning" : "Maintain Level"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Roadmap Tab */}
        <TabsContent value="roadmap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5 text-primary" />
                <span>Data Analyst Roadmap</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {roadmapData.map((item, index) => {
                  const StatusIcon = getStatusIcon(item.status);
                  return (
                    <div key={item.id} className="flex items-start space-x-4 p-4 border border-border rounded-lg">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        item.status === 'completed' ? 'bg-success text-white' : 
                        item.status === 'in-progress' ? 'bg-primary text-white' : 
                        'bg-muted text-muted-foreground'
                      }`}>
                        <StatusIcon className="w-4 h-4" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium">{item.title}</h3>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="text-xs">
                              {item.type}
                            </Badge>
                            <Badge variant="secondary" className="text-xs">
                              +{item.xp} XP
                            </Badge>
                          </div>
                        </div>
                        
                        <p className="text-sm text-muted-foreground mb-2">
                          {item.description}
                        </p>
                        
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{item.duration}</span>
                          </div>
                          <div className={`capitalize ${getStatusColor(item.status)}`}>
                            {item.status.replace('-', ' ')}
                          </div>
                        </div>
                      </div>
                      
                      {item.status === 'upcoming' && (
                        <Button size="sm" variant="outline">
                          Start
                        </Button>
                      )}
                      
                      {item.status === 'in-progress' && (
                        <Button size="sm">
                          Continue
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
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
                    <div className="text-2xl font-bold">74%</div>
                    <div className="text-sm text-muted-foreground">Avg Skill Score</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-chart-2" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">12</div>
                    <div className="text-sm text-muted-foreground">Courses Completed</div>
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
                    <div className="text-sm text-muted-foreground">Certifications</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Skill Improvement Suggestions */}
          <Card>
            <CardHeader>
              <CardTitle>Improvement Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    skill: "Python",
                    currentGap: 20,
                    recommendation: "Complete Python for Data Analysis course",
                    impact: "High",
                    timeEstimate: "3 weeks"
                  },
                  {
                    skill: "Project Management",
                    currentGap: 15,
                    recommendation: "Obtain PMP certification",
                    impact: "Medium",
                    timeEstimate: "2 months"
                  },
                  {
                    skill: "Statistics",
                    currentGap: 10,
                    recommendation: "Practice with real datasets",
                    impact: "Medium",
                    timeEstimate: "4 weeks"
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                    <div className="space-y-1">
                      <div className="font-medium">{item.skill} improvement</div>
                      <div className="text-sm text-muted-foreground">{item.recommendation}</div>
                      <div className="flex items-center space-x-4 text-xs">
                        <span>Gap: {item.currentGap}%</span>
                        <span>Impact: {item.impact}</span>
                        <span>Time: {item.timeEstimate}</span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Start
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}