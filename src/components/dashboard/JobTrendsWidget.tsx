import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { TrendingUp, Briefcase, MapPin, Clock, ArrowUpRight } from "lucide-react";

interface JobTrend {
  role: string;
  postings: number;
  change: number;
  trending: boolean;
}

interface TrendData {
  month: string;
  jobs: number;
}

interface JobTrendsWidgetProps {
  trends?: JobTrend[];
  chartData?: TrendData[];
  className?: string;
}

const defaultTrends: JobTrend[] = [
  { role: "Data Analyst", postings: 234, change: 15, trending: true },
  { role: "Business Analyst", postings: 189, change: 8, trending: true },
  { role: "Product Manager", postings: 156, change: -3, trending: false },
  { role: "UX Designer", postings: 142, change: 12, trending: true },
];

const defaultChartData: TrendData[] = [
  { month: "Jan", jobs: 120 },
  { month: "Feb", jobs: 145 },
  { month: "Mar", jobs: 180 },
  { month: "Apr", jobs: 165 },
  { month: "May", jobs: 200 },
  { month: "Jun", jobs: 234 },
];

const sampleJobs = [
  {
    title: "Data Analyst",
    company: "TechCorp",
    location: "Bangalore",
    posted: "2 hours ago",
    salary: "₹6-8L"
  },
  {
    title: "Business Intelligence Analyst",
    company: "DataFlow Inc",
    location: "Mumbai",
    posted: "5 hours ago",
    salary: "₹7-10L"
  },
  {
    title: "Market Research Analyst",
    company: "InsightPro",
    location: "Remote",
    posted: "1 day ago",
    salary: "₹5-7L"
  }
];

export function JobTrendsWidget({ 
  trends = defaultTrends,
  chartData = defaultChartData,
  className 
}: JobTrendsWidgetProps) {
  const navigate = useNavigate();

  const handleViewAllCareers = () => {
    navigate('/careers');
  };
  return (
    <Card className={`hover-lift ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-chart-2 to-success rounded-lg flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <CardTitle className="text-lg">Live Job Trends</CardTitle>
          </div>
          <Badge variant="outline" className="text-xs">
            <Clock className="w-3 h-3 mr-1" />
            Real-time
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Trending Chart */}
        <div className="h-32">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{
                  background: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px"
                }}
              />
              <Line
                type="monotone"
                dataKey="jobs"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ fill: "hsl(var(--chart-2))", strokeWidth: 0, r: 3 }}
                activeDot={{ r: 4, fill: "hsl(var(--chart-2))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Top Trending Roles */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium">Top Trending Roles</h4>
          {trends.slice(0, 3).map((trend, index) => (
            <div key={trend.role} className="flex items-center justify-between p-2 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-primary/10 rounded-md flex items-center justify-center text-xs font-medium text-primary">
                  {index + 1}
                </div>
                <span className="text-sm font-medium">{trend.role}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs text-muted-foreground">{trend.postings} jobs</span>
                <Badge 
                  variant={trend.change > 0 ? "default" : "secondary"}
                  className={`text-xs ${
                    trend.change > 0 
                      ? "bg-success/10 text-success border-success/20" 
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {trend.change > 0 ? '+' : ''}{trend.change}%
                </Badge>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Job Postings Sample */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium">Latest Postings</h4>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-xs text-primary p-0 h-auto"
              onClick={handleViewAllCareers}
            >
              View all <ArrowUpRight className="w-3 h-3 ml-1" />
            </Button>
          </div>
          
          <div className="space-y-2">
            {sampleJobs.map((job, index) => (
              <div key={index} className="p-2 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">{job.title}</div>
                    <div className="flex items-center space-x-3 text-xs text-muted-foreground mt-1">
                      <span>{job.company}</span>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{job.location}</span>
                      </div>
                      <span>{job.posted}</span>
                    </div>
                  </div>
                  <div className="text-xs font-medium text-primary ml-2">
                    {job.salary}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Key Skills in Demand */}
        <div className="bg-gradient-to-r from-primary/5 to-chart-2/5 rounded-lg p-3">
          <div className="text-sm font-medium mb-2">Skills in High Demand</div>
          <div className="flex flex-wrap gap-1.5">
            {["SQL", "Python", "Tableau", "Power BI", "Statistics"].map((skill) => (
              <Badge key={skill} variant="secondary" className="text-xs bg-primary/10 text-primary">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}