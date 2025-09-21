import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  MapPin, 
  DollarSign, 
  Users, 
  ArrowRight,
  Info,
  Briefcase
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CareerCardProps {
  career: {
    id: string;
    title: string;
    description: string;
    requiredSkills: string[];
    avgSalary: string;
    growthRate: string;
    matchPercentage: number;
    jobPostings: number;
    location?: string;
    remote?: boolean;
    experienceLevel: "Entry" | "Mid" | "Senior";
    trending?: boolean;
  };
  onViewDetails?: (careerId: string) => void;
  onStartRoadmap?: (careerId: string) => void;
  className?: string;
}

export function CareerCard({ career, onViewDetails, onStartRoadmap, className }: CareerCardProps) {
  const getMatchColor = (percentage: number) => {
    if (percentage >= 80) return "bg-success/10 text-success border-success/20";
    if (percentage >= 60) return "bg-warning/10 text-warning border-warning/20";
    return "bg-muted text-muted-foreground border-border";
  };

  const getExperienceColor = (level: string) => {
    switch (level) {
      case "Entry": return "bg-chart-2/10 text-chart-2";
      case "Mid": return "bg-chart-3/10 text-chart-3";
      case "Senior": return "bg-chart-4/10 text-chart-4";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card className={cn("career-card group", className)}>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                {career.title}
              </h3>
              {career.trending && (
                <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Trending
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
              {career.description}
            </p>
          </div>
          
          <div className="ml-4">
            <Badge className={cn("text-xs font-semibold", getMatchColor(career.matchPercentage))}>
              {career.matchPercentage}% Match
            </Badge>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-4">
          <div className="flex flex-wrap gap-1.5">
            {career.requiredSkills.slice(0, 4).map((skill, index) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {career.requiredSkills.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{career.requiredSkills.length - 4} more
              </Badge>
            )}
          </div>
        </div>

        {/* Key Info */}
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div className="flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium">{career.avgSalary}</span>
          </div>
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            <span>{career.growthRate} growth</span>
          </div>
          <div className="flex items-center space-x-2">
            <Briefcase className="w-4 h-4 text-muted-foreground" />
            <Badge variant="outline" className={getExperienceColor(career.experienceLevel)}>
              {career.experienceLevel}
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs">
              {career.remote ? "Remote" : career.location || "Various"}
            </span>
          </div>
        </div>

        {/* Job Market Evidence */}
        <div className="bg-muted/50 rounded-lg p-3 mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">Live Market Data</span>
            <Button
              variant="ghost"
              size="sm"
              className="p-0 h-auto text-xs text-primary hover:text-primary-hover"
              onClick={() => onViewDetails?.(career.id)}
            >
              <Info className="w-3 h-3 mr-1" />
              Why this match?
            </Button>
          </div>
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <Users className="w-3 h-3 text-muted-foreground" />
              <span>{career.jobPostings} active jobs</span>
            </div>
            <div className="text-muted-foreground">•</div>
            <div className="text-muted-foreground">Updated today</div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="default"
            size="sm"
            className="flex-1"
            onClick={() => onStartRoadmap?.(career.id)}
          >
            Start Roadmap
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails?.(career.id)}
          >
            View Details
          </Button>
        </div>

        {/* Match Explanation Tooltip Content (Hidden by default) */}
        <div className="hidden group-hover:block absolute top-full left-0 right-0 mt-2 p-3 bg-popover border border-border rounded-lg shadow-lg z-10">
          <div className="text-xs">
            <div className="font-medium mb-1">Match based on:</div>
            <div className="space-y-1 text-muted-foreground">
              <div>• Your Skill DNA + recent job demand</div>
              <div>• {Math.floor(career.matchPercentage * 0.6)}% skill overlap</div>
              <div>• {career.jobPostings} job postings (last 30 days)</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}