import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Plus, 
  Folder, 
  Clock, 
  Award, 
  Users, 
  Eye,
  Upload,
  CheckCircle,
  Circle,
  Play,
  BarChart3,
  FileText,
  Code,
  Database
} from "lucide-react";

const projectTemplates = [
  {
    id: "customer-analysis",
    title: "Customer Segmentation Analysis",
    description: "Analyze customer data to identify key segments and behavior patterns",
    difficulty: "Intermediate",
    duration: "1-2 weeks",
    skills: ["SQL", "Data Analysis", "Excel", "Statistics"],
    deliverables: ["Analysis Report", "Customer Segments", "Recommendations"],
    category: "Data Analysis"
  },
  {
    id: "sales-dashboard",
    title: "Sales Performance Dashboard",
    description: "Create an interactive dashboard to track sales metrics and KPIs",
    difficulty: "Advanced",
    duration: "2-3 weeks",
    skills: ["Tableau", "SQL", "Data Visualization", "Business Intelligence"],
    deliverables: ["Interactive Dashboard", "Data Model", "User Guide"],
    category: "Business Intelligence"
  },
  {
    id: "market-research",
    title: "Market Research Project",
    description: "Conduct comprehensive market research and competitive analysis",
    difficulty: "Beginner",
    duration: "1 week",
    skills: ["Research", "Analysis", "Presentation", "Excel"],
    deliverables: ["Research Report", "Market Analysis", "Presentation"],
    category: "Business Analysis"
  },
  {
    id: "automation-script",
    title: "Data Processing Automation",
    description: "Build Python scripts to automate repetitive data processing tasks",
    difficulty: "Intermediate",
    duration: "1-2 weeks",
    skills: ["Python", "Automation", "Data Processing", "APIs"],
    deliverables: ["Python Scripts", "Documentation", "Test Cases"],
    category: "Programming"
  }
];

const userProjects = [
  {
    id: "proj-1",
    title: "E-commerce Customer Analysis",
    template: "customer-analysis",
    status: "completed",
    progress: 100,
    startDate: "2024-01-15",
    endDate: "2024-01-28",
    xpEarned: 150,
    mentorReviews: 2,
    peerReviews: 3,
    rating: 4.5,
    deliverables: [
      { name: "Analysis Report", uploaded: true, url: "#" },
      { name: "Customer Segments", uploaded: true, url: "#" },
      { name: "Recommendations", uploaded: true, url: "#" }
    ]
  },
  {
    id: "proj-2",
    title: "Monthly Sales Dashboard",
    template: "sales-dashboard",
    status: "in-progress",
    progress: 65,
    startDate: "2024-02-01",
    endDate: null,
    xpEarned: 0,
    mentorReviews: 0,
    peerReviews: 1,
    rating: null,
    deliverables: [
      { name: "Interactive Dashboard", uploaded: false, url: null },
      { name: "Data Model", uploaded: true, url: "#" },
      { name: "User Guide", uploaded: false, url: null }
    ]
  }
];

export default function Projects() {
  const [activeTab, setActiveTab] = useState("my-projects");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [showProjectBuilder, setShowProjectBuilder] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-success text-success-foreground";
      case "in-progress": return "bg-primary text-primary-foreground";
      case "pending": return "bg-warning text-warning-foreground";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-chart-2/10 text-chart-2";
      case "Intermediate": return "bg-chart-3/10 text-chart-3";
      case "Advanced": return "bg-chart-5/10 text-chart-5";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Projects & Portfolio</h1>
          <p className="text-muted-foreground mt-1">
            Build hands-on projects to showcase your skills and advance your career
          </p>
        </div>
        <Dialog open={showProjectBuilder} onOpenChange={setShowProjectBuilder}>
          <DialogTrigger asChild>
            <Button className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>New Project</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle>Micro-Project Builder</DialogTitle>
            </DialogHeader>
            <MicroProjectBuilder onClose={() => setShowProjectBuilder(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="my-projects" className="flex items-center space-x-2">
            <Folder className="w-4 h-4" />
            <span>My Projects</span>
          </TabsTrigger>
          <TabsTrigger value="templates" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span>Templates</span>
          </TabsTrigger>
          <TabsTrigger value="showcase" className="flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>Showcase</span>
          </TabsTrigger>
        </TabsList>

        {/* My Projects Tab */}
        <TabsContent value="my-projects" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {userProjects.map((project) => (
              <Card key={project.id} className="hover-lift">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                    <Badge className={getStatusColor(project.status)}>
                      {project.status.replace('-', ' ')}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 text-center text-sm">
                    <div className="space-y-1">
                      <div className="font-medium">{project.xpEarned || 0}</div>
                      <div className="text-xs text-muted-foreground">XP Earned</div>
                    </div>
                    <div className="space-y-1">
                      <div className="font-medium">{project.mentorReviews}</div>
                      <div className="text-xs text-muted-foreground">Mentor Reviews</div>
                    </div>
                    <div className="space-y-1">
                      <div className="font-medium">{project.peerReviews}</div>
                      <div className="text-xs text-muted-foreground">Peer Reviews</div>
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Deliverables</div>
                    {project.deliverables.map((deliverable, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
                        <div className="flex items-center space-x-2">
                          {deliverable.uploaded ? (
                            <CheckCircle className="w-4 h-4 text-success" />
                          ) : (
                            <Circle className="w-4 h-4 text-muted-foreground" />
                          )}
                          <span className="text-sm">{deliverable.name}</span>
                        </div>
                        {deliverable.uploaded ? (
                          <Button size="sm" variant="ghost" className="p-1 h-auto">
                            <Eye className="w-3 h-3" />
                          </Button>
                        ) : (
                          <Button size="sm" variant="ghost" className="p-1 h-auto">
                            <Upload className="w-3 h-3" />
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    {project.status === "in-progress" ? (
                      <Button size="sm" className="flex-1">
                        <Play className="w-4 h-4 mr-2" />
                        Continue
                      </Button>
                    ) : (
                      <Button size="sm" variant="outline" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    )}
                    <Button size="sm" variant="outline">
                      Share
                    </Button>
                  </div>

                  {/* Rating (if completed) */}
                  {project.rating && (
                    <div className="flex items-center justify-center space-x-1 p-2 bg-success/10 rounded-lg">
                      <Award className="w-4 h-4 text-success" />
                      <span className="text-sm font-medium text-success">
                        {project.rating}/5 Rating
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectTemplates.map((template) => (
              <Card key={template.id} className="hover-lift cursor-pointer">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{template.title}</CardTitle>
                    <Badge className={getDifficultyColor(template.difficulty)}>
                      {template.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {template.description}
                  </p>

                  {/* Duration */}
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{template.duration}</span>
                  </div>

                  {/* Skills */}
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Skills You'll Use</div>
                    <div className="flex flex-wrap gap-1">
                      {template.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Deliverables</div>
                    <div className="space-y-1">
                      {template.deliverables.map((deliverable, index) => (
                        <div key={index} className="flex items-center space-x-2 text-xs">
                          <CheckCircle className="w-3 h-3 text-muted-foreground" />
                          <span>{deliverable}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button 
                    className="w-full"
                    onClick={() => {
                      setSelectedTemplate(template.id);
                      setShowProjectBuilder(true);
                    }}
                  >
                    Start Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Showcase Tab */}
        <TabsContent value="showcase" className="space-y-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Eye className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Community Showcase</h3>
            <p className="text-muted-foreground mb-4">
              Discover amazing projects created by the CareerMate community
            </p>
            <Button variant="outline">Coming Soon</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function MicroProjectBuilder({ onClose }: { onClose: () => void }) {
  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Project Title</label>
          <Input
            placeholder="Enter project title..."
            value={projectTitle}
            onChange={(e) => setProjectTitle(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <Textarea
            placeholder="Describe what this project will accomplish..."
            value={projectDescription}
            onChange={(e) => setProjectDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Skills & Tools</label>
          <div className="flex flex-wrap gap-2">
            {["SQL", "Python", "Excel", "Tableau", "Statistics", "Machine Learning"].map((skill) => (
              <Badge
                key={skill}
                variant={selectedSkills.includes(skill) ? "default" : "outline"}
                className="cursor-pointer"
                onClick={() => {
                  setSelectedSkills(prev =>
                    prev.includes(skill)
                      ? prev.filter(s => s !== skill)
                      : [...prev, skill]
                  );
                }}
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-2">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={onClose}>
          Create Project
        </Button>
      </div>
    </div>
  );
}