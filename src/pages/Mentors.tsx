import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Star, 
  MessageCircle, 
  Calendar, 
  Users, 
  Award,
  MapPin,
  Clock,
  Video,
  Coffee,
  CheckCircle
} from "lucide-react";

const mentorsData = [
  {
    id: "sarah-johnson",
    name: "Sarah Johnson",
    title: "Senior Data Scientist",
    company: "Microsoft",
    experience: "8 years",
    rating: 4.9,
    reviews: 127,
    specialties: ["Data Science", "Machine Learning", "Python", "Statistics"],
    location: "Seattle, USA",
    timezone: "PST",
    hourlyRate: "$75",
    responseTime: "< 2 hours",
    languages: ["English", "Spanish"],
    availability: "Available",
    sessions: 450,
    avatar: null,
    bio: "Passionate about helping aspiring data scientists break into the field. 8+ years at top tech companies.",
    sessionTypes: ["1:1 Mentoring", "Code Review", "Career Guidance", "Mock Interviews"]
  },
  {
    id: "raj-patel",
    name: "Raj Patel",
    title: "Product Manager",
    company: "Google",
    experience: "6 years",
    rating: 4.8,
    reviews: 89,
    specialties: ["Product Management", "Strategy", "Analytics", "Leadership"],
    location: "Bangalore, India",
    timezone: "IST",
    hourlyRate: "$45",
    responseTime: "< 4 hours",
    languages: ["English", "Hindi", "Gujarati"],
    availability: "Available",
    sessions: 320,
    avatar: null,
    bio: "Former startup founder turned PM. Helping professionals navigate product careers in tech.",
    sessionTypes: ["Career Guidance", "Product Strategy", "Portfolio Review"]
  },
  {
    id: "emma-chen",
    name: "Emma Chen",
    title: "UX Design Lead",
    company: "Airbnb",
    experience: "5 years",
    rating: 4.9,
    reviews: 156,
    specialties: ["UX Design", "User Research", "Prototyping", "Design Systems"],
    location: "San Francisco, USA",
    timezone: "PST",
    hourlyRate: "$60",
    responseTime: "< 3 hours",
    languages: ["English", "Mandarin"],
    availability: "Busy",
    sessions: 380,
    avatar: null,
    bio: "Award-winning designer passionate about creating inclusive, user-centered experiences.",
    sessionTypes: ["Portfolio Review", "Design Critique", "Career Guidance"]
  }
];

const upcomingSessions = [
  {
    id: "session-1",
    mentor: "Sarah Johnson",
    title: "Data Science Career Path Discussion",
    date: "2024-02-25",
    time: "10:00 AM",
    duration: "60 min",
    type: "Video Call",
    status: "confirmed"
  },
  {
    id: "session-2",
    mentor: "Raj Patel",
    title: "Product Portfolio Review",
    date: "2024-02-27",
    time: "3:00 PM",
    duration: "45 min",
    type: "Video Call",
    status: "pending"
  }
];

export default function Mentors() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDomain, setSelectedDomain] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [activeTab, setActiveTab] = useState("find-mentors");

  const filteredMentors = mentorsData.filter(mentor => {
    const matchesSearch = mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mentor.specialties.some(spec => spec.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDomain = selectedDomain === "all" || !selectedDomain || mentor.specialties.some(spec => spec.includes(selectedDomain));
    const matchesLocation = selectedLocation === "all" || !selectedLocation || mentor.location.includes(selectedLocation);
    
    return matchesSearch && matchesDomain && matchesLocation;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mentors & Community</h1>
          <p className="text-muted-foreground mt-1">
            Connect with industry experts and grow your professional network
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="bg-primary/10 text-primary">
            {filteredMentors.length} mentors available
          </Badge>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="find-mentors" className="flex items-center space-x-2">
            <Users className="w-4 h-4" />
            <span>Find Mentors</span>
          </TabsTrigger>
          <TabsTrigger value="my-sessions" className="flex items-center space-x-2">
            <Calendar className="w-4 h-4" />
            <span>My Sessions</span>
          </TabsTrigger>
          <TabsTrigger value="community" className="flex items-center space-x-2">
            <MessageCircle className="w-4 h-4" />
            <span>Community</span>
          </TabsTrigger>
        </TabsList>

        {/* Find Mentors Tab */}
        <TabsContent value="find-mentors" className="space-y-6">
          {/* Search and Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search mentors by name or expertise..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Domain</label>
                    <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                      <SelectTrigger>
                        <SelectValue placeholder="Any domain" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any domain</SelectItem>
                        <SelectItem value="Data">Data Science</SelectItem>
                        <SelectItem value="Product">Product Management</SelectItem>
                        <SelectItem value="Design">UX Design</SelectItem>
                        <SelectItem value="Engineering">Software Engineering</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Location</label>
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger>
                        <SelectValue placeholder="Any location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Any location</SelectItem>
                        <SelectItem value="USA">USA</SelectItem>
                        <SelectItem value="India">India</SelectItem>
                        <SelectItem value="Europe">Europe</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Availability</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Any time" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available now</SelectItem>
                        <SelectItem value="this-week">This week</SelectItem>
                        <SelectItem value="next-week">Next week</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Mentors Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredMentors.map((mentor) => (
              <Card key={mentor.id} className="hover-lift">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start space-x-4 mb-4">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={mentor.avatar || undefined} />
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {mentor.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{mentor.name}</h3>
                      <p className="text-sm text-muted-foreground">{mentor.title} at {mentor.company}</p>
                      <div className="flex items-center space-x-4 mt-1 text-xs text-muted-foreground">
                        <span>{mentor.experience} experience</span>
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" />
                          <span>{mentor.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge 
                        variant={mentor.availability === "Available" ? "default" : "secondary"}
                        className={mentor.availability === "Available" ? "bg-success text-success-foreground" : ""}
                      >
                        {mentor.availability}
                      </Badge>
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-muted-foreground mb-4">{mentor.bio}</p>

                  {/* Specialties */}
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2">Specialties</div>
                    <div className="flex flex-wrap gap-1">
                      {mentor.specialties.map((specialty) => (
                        <Badge key={specialty} variant="secondary" className="text-xs">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    <div className="space-y-1">
                      <div className="flex items-center justify-center space-x-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-current" />
                        <span className="text-sm font-medium">{mentor.rating}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{mentor.reviews} reviews</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{mentor.sessions}</div>
                      <div className="text-xs text-muted-foreground">sessions</div>
                    </div>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{mentor.hourlyRate}</div>
                      <div className="text-xs text-muted-foreground">per hour</div>
                    </div>
                  </div>

                  {/* Session Types */}
                  <div className="mb-4">
                    <div className="text-sm font-medium mb-2">Session Types</div>
                    <div className="flex flex-wrap gap-1">
                      {mentor.sessionTypes.slice(0, 3).map((type) => (
                        <Badge key={type} variant="outline" className="text-xs">
                          {type}
                        </Badge>
                      ))}
                      {mentor.sessionTypes.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{mentor.sessionTypes.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Response Time */}
                  <div className="flex items-center justify-between mb-4 p-2 bg-muted/30 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Response time</span>
                    </div>
                    <span className="text-sm font-medium">{mentor.responseTime}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2">
                    <Button className="flex-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      Book Session
                    </Button>
                    <Button variant="outline" size="sm">
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* My Sessions Tab */}
        <TabsContent value="my-sessions" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Upcoming Sessions */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold">Upcoming Sessions</h3>
              {upcomingSessions.map((session) => (
                <Card key={session.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{session.title}</h4>
                      <Badge 
                        variant={session.status === "confirmed" ? "default" : "secondary"}
                        className={session.status === "confirmed" ? "bg-success text-success-foreground" : ""}
                      >
                        {session.status}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <Users className="w-4 h-4" />
                        <span>with {session.mentor}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{session.date} at {session.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Video className="w-4 h-4" />
                        <span>{session.type} • {session.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 mt-4">
                      <Button size="sm">Join Meeting</Button>
                      <Button size="sm" variant="outline">Reschedule</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Session Stats */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Your Stats</h3>
              <Card>
                <CardContent className="p-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Total Sessions</span>
                    <span className="font-medium">12</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">This Month</span>
                    <span className="font-medium">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Avg Rating</span>
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-500 fill-current" />
                      <span className="font-medium">4.8</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Hours Mentored</span>
                    <span className="font-medium">18.5</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Community Tab */}
        <TabsContent value="community" className="space-y-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <MessageCircle className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Community Features</h3>
            <p className="text-muted-foreground mb-4">
              Connect with peers, share experiences, and learn together
            </p>
            <Button variant="outline">Coming Soon</Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}