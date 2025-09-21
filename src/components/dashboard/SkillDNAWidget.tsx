import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts";
import { Dna, TrendingUp, BookOpen, Trophy } from "lucide-react";

interface SkillData {
  skill: string;
  current: number;
  market: number;
  fullMark: 100;
}

interface SkillDNAWidgetProps {
  skills?: SkillData[];
  lastUpdated?: string;
  onRecalculate?: () => void;
  className?: string;
}

const defaultSkills: SkillData[] = [
  { skill: "Data Analysis", current: 85, market: 92, fullMark: 100 },
  { skill: "SQL", current: 78, market: 88, fullMark: 100 },
  { skill: "Excel", current: 90, market: 75, fullMark: 100 },
  { skill: "Statistics", current: 70, market: 85, fullMark: 100 },
  { skill: "Python", current: 65, market: 90, fullMark: 100 },
  { skill: "Visualization", current: 82, market: 80, fullMark: 100 },
];

export function SkillDNAWidget({ 
  skills = defaultSkills,
  lastUpdated,
  onRecalculate,
  className 
}: SkillDNAWidgetProps) {
  const [currentTime, setCurrentTime] = useState(new Date());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000); // Update every 30 seconds
    
    return () => clearInterval(interval);
  }, []);
  
  const getRelativeTime = () => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - currentTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return "Just now";
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };
  
  const averageScore = Math.round(skills.reduce((acc, skill) => acc + skill.current, 0) / skills.length);
  const topSkills = skills.sort((a, b) => b.current - a.current).slice(0, 3);

  return (
    <Card className={`hover-lift ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center">
              <Dna className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="text-lg">Skill DNA</CardTitle>
          </div>
          <Badge variant="outline" className="text-xs">
            Updated {lastUpdated || getRelativeTime()}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Radar Chart */}
        <div className="h-40">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={skills} margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis 
                dataKey="skill" 
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <PolarRadiusAxis 
                angle={90} 
                domain={[0, 100]} 
                tick={false} 
                axisLine={false}
              />
              <Radar
                name="Your Skills"
                dataKey="current"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.2}
                strokeWidth={2}
              />
              <Radar
                name="Market Demand"
                dataKey="market"
                stroke="hsl(var(--chart-2))"
                fill="hsl(var(--chart-2))"
                fillOpacity={0.1}
                strokeWidth={1}
                strokeDasharray="3 3"
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Skill Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Top Skills</span>
            <div className="flex items-center space-x-1 text-xs text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span>You</span>
              <div className="w-2 h-2 rounded-full bg-chart-2 ml-2"></div>
              <span>Market</span>
            </div>
          </div>
          
          {topSkills.map((skill, index) => (
            <div key={skill.skill} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{skill.skill}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">{skill.current}%</span>
                  {skill.current > skill.market && (
                    <TrendingUp className="w-3 h-3 text-success" />
                  )}
                </div>
              </div>
              <div className="relative">
                <Progress value={skill.current} className="h-2" />
                <div 
                  className="absolute top-0 h-2 w-1 bg-chart-2 rounded-full"
                  style={{ left: `${skill.market}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <BookOpen className="w-3 h-3" />
              <span>40% courses</span>
            </div>
            <div className="flex items-center space-x-1">
              <Trophy className="w-3 h-3" />
              <span>30% projects</span>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={onRecalculate}>
            Recalculate
          </Button>
        </div>

        {/* Overall Score */}
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-3 mt-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium">Overall Skill Score</div>
              <div className="text-xs text-muted-foreground">Based on market alignment</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">{averageScore}%</div>
              <div className="text-xs text-muted-foreground">Market ready</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}