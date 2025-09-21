import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CareerCard } from "@/components/careers/CareerCard";
import { 
  Search, 
  Filter, 
  SlidersHorizontal,
  MapPin,
  DollarSign,
  Clock,
  Briefcase
} from "lucide-react";

const careerData = [
  {
    id: "data-analyst",
    title: "Data Analyst",
    description: "Analyze complex datasets to provide actionable business insights and support data-driven decision making across organizations.",
    requiredSkills: ["SQL", "Excel", "Python", "Statistics", "Tableau", "Data Visualization"],
    avgSalary: "₹6,00,000",
    growthRate: "15%",
    matchPercentage: 85,
    jobPostings: 234,
    location: "Bangalore",
    remote: true,
    experienceLevel: "Mid" as const,
    trending: true
  },
  {
    id: "business-analyst",
    title: "Business Analyst",
    description: "Bridge the gap between IT and business by analyzing processes, determining requirements, and delivering data-driven recommendations.",
    requiredSkills: ["Business Process", "Requirements Analysis", "SQL", "Excel", "Stakeholder Management"],
    avgSalary: "₹7,50,000",
    growthRate: "12%",
    matchPercentage: 78,
    jobPostings: 189,
    location: "Mumbai",
    remote: false,
    experienceLevel: "Mid" as const,
    trending: true
  },
  {
    id: "product-manager",
    title: "Product Manager",
    description: "Drive product strategy, roadmap planning, and cross-functional coordination to deliver successful digital products to market.",
    requiredSkills: ["Product Strategy", "Market Research", "Analytics", "Agile", "User Experience", "Communication"],
    avgSalary: "₹12,00,000",
    growthRate: "8%",
    matchPercentage: 65,
    jobPostings: 156,
    location: "Bangalore",
    remote: true,
    experienceLevel: "Senior" as const,
    trending: false
  },
  {
    id: "ux-designer",
    title: "UX Designer",
    description: "Design intuitive user experiences through research, prototyping, and testing to create user-centered digital products.",
    requiredSkills: ["User Research", "Prototyping", "Figma", "Usability Testing", "Information Architecture"],
    avgSalary: "₹8,50,000",
    growthRate: "18%",
    matchPercentage: 72,
    jobPostings: 142,
    location: "Pune",
    remote: true,
    experienceLevel: "Mid" as const,
    trending: true
  },
  {
    id: "software-engineer",
    title: "Software Engineer",
    description: "Develop, test, and maintain software applications using modern programming languages and development practices.",
    requiredSkills: ["JavaScript", "React", "Node.js", "Git", "Problem Solving", "Algorithms"],
    avgSalary: "₹9,00,000",
    growthRate: "20%",
    matchPercentage: 58,
    jobPostings: 420,
    location: "Hyderabad",
    remote: true,
    experienceLevel: "Entry" as const,
    trending: true
  },
  {
    id: "digital-marketer",
    title: "Digital Marketing Specialist",
    description: "Plan and execute digital marketing campaigns across multiple channels to drive brand awareness and customer acquisition.",
    requiredSkills: ["SEO", "SEM", "Social Media", "Analytics", "Content Marketing", "Email Marketing"],
    avgSalary: "₹5,50,000",
    growthRate: "22%",
    matchPercentage: 69,
    jobPostings: 178,
    location: "Delhi",
    remote: true,
    experienceLevel: "Entry" as const,
    trending: true
  }
];

export default function Careers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedSalary, setSelectedSalary] = useState("");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredCareers = careerData.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         career.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         career.requiredSkills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesLocation = selectedLocation === "all" || !selectedLocation || career.location === selectedLocation || career.remote;
    const matchesExperience = selectedExperience === "all" || !selectedExperience || career.experienceLevel === selectedExperience;
    const matchesRemote = !remoteOnly || career.remote;
    
    return matchesSearch && matchesLocation && matchesExperience && matchesRemote;
  });

  const handleViewDetails = (careerId: string) => {
    console.log("View details for:", careerId);
  };

  const handleStartRoadmap = (careerId: string) => {
    console.log("Start roadmap for:", careerId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Career Discovery</h1>
          <p className="text-muted-foreground mt-1">
            Find roles that match your Skill DNA and career goals
          </p>
        </div>
        <Badge variant="secondary" className="bg-primary/10 text-primary">
          {filteredCareers.length} matches found
        </Badge>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search careers, skills, or companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Filter Toggle */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Filters</span>
                {(selectedLocation || selectedExperience || selectedSalary || remoteOnly) && (
                  <Badge variant="secondary" className="ml-2">
                    Active
                  </Badge>
                )}
              </Button>

              <div className="text-sm text-muted-foreground">
                Showing {filteredCareers.length} of {careerData.length} careers
              </div>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>Location</span>
                  </label>
                  <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any location</SelectItem>
                      <SelectItem value="Bangalore">Bangalore</SelectItem>
                      <SelectItem value="Mumbai">Mumbai</SelectItem>
                      <SelectItem value="Delhi">Delhi</SelectItem>
                      <SelectItem value="Pune">Pune</SelectItem>
                      <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center space-x-1">
                    <Briefcase className="w-3 h-3" />
                    <span>Experience</span>
                  </label>
                  <Select value={selectedExperience} onValueChange={setSelectedExperience}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any level</SelectItem>
                      <SelectItem value="Entry">Entry Level</SelectItem>
                      <SelectItem value="Mid">Mid Level</SelectItem>
                      <SelectItem value="Senior">Senior Level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center space-x-1">
                    <DollarSign className="w-3 h-3" />
                    <span>Salary Range</span>
                  </label>
                  <Select value={selectedSalary} onValueChange={setSelectedSalary}>
                    <SelectTrigger>
                      <SelectValue placeholder="Any range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any range</SelectItem>
                      <SelectItem value="0-5">0-5 LPA</SelectItem>
                      <SelectItem value="5-10">5-10 LPA</SelectItem>
                      <SelectItem value="10-15">10-15 LPA</SelectItem>
                      <SelectItem value="15+">15+ LPA</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Options</label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="remote"
                      checked={remoteOnly}
                      onChange={(e) => setRemoteOnly(e.target.checked)}
                      className="rounded border-border"
                    />
                    <label htmlFor="remote" className="text-sm">Remote only</label>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Career Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCareers.map((career) => (
          <CareerCard
            key={career.id}
            career={career}
            onViewDetails={handleViewDetails}
            onStartRoadmap={handleStartRoadmap}
          />
        ))}
      </div>

      {/* Empty State */}
      {filteredCareers.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No careers found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or filters to find more careers.
            </p>
            <Button onClick={() => {
              setSearchQuery("");
              setSelectedLocation("all");
              setSelectedExperience("all");
              setSelectedSalary("all");
              setRemoteOnly(false);
            }}>
              Clear all filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}