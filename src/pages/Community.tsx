import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  Award,
  Heart,
  MessageCircle,
  Share,
  BookOpen,
  Lightbulb,
  HelpCircle
} from "lucide-react";

const communityPosts = [
  {
    id: "post-1",
    author: {
      name: "Priya Sharma",
      avatar: null,
      title: "Data Analyst",
      level: 3
    },
    content: "Just completed my first SQL project! 🎉 The Customer Segmentation Analysis was challenging but so rewarding. Thanks to my mentor Sarah for the guidance!",
    timestamp: "2 hours ago",
    likes: 24,
    comments: 8,
    shares: 3,
    tags: ["SQL", "Data Analysis", "Achievement"],
    type: "achievement"
  },
  {
    id: "post-2",
    author: {
      name: "Rahul Kumar",
      avatar: null,
      title: "Aspiring Product Manager",
      level: 2
    },
    content: "Looking for advice on transitioning from engineering to product management. Has anyone here made a similar switch? What skills should I focus on?",
    timestamp: "4 hours ago",
    likes: 15,
    comments: 12,
    shares: 2,
    tags: ["Career Advice", "Product Management", "Career Switch"],
    type: "question"
  },
  {
    id: "post-3",
    author: {
      name: "Emma Wilson",
      avatar: null,
      title: "UX Designer",
      level: 4
    },
    content: "Sharing my portfolio review checklist for fellow designers. These 10 points helped me land interviews at top companies! 📋✨",
    timestamp: "6 hours ago",
    likes: 42,
    comments: 18,
    shares: 15,
    tags: ["UX Design", "Portfolio", "Tips"],
    type: "resource"
  }
];

const communityStats = {
  totalMembers: 12450,
  activeToday: 1234,
  postsToday: 89,
  topContributors: [
    { name: "Sarah Johnson", points: 2456, badge: "Mentor" },
    { name: "Alex Chen", points: 1890, badge: "Helper" },
    { name: "Maria Garcia", points: 1654, badge: "Contributor" }
  ]
};

const categories = [
  {
    name: "Career Advice",
    icon: Lightbulb,
    posts: 1234,
    description: "Get guidance on career transitions and growth"
  },
  {
    name: "Technical Help",
    icon: HelpCircle,
    posts: 856,
    description: "Ask questions about tools, coding, and technical skills"
  },
  {
    name: "Project Showcase",
    icon: Award,
    posts: 642,
    description: "Share your projects and get feedback"
  },
  {
    name: "Study Groups",
    icon: BookOpen,
    posts: 423,
    description: "Find study partners and learning groups"
  }
];

export default function Community() {
  const getPostIcon = (type: string) => {
    switch (type) {
      case "achievement": return Award;
      case "question": return HelpCircle;
      case "resource": return BookOpen;
      default: return MessageCircle;
    }
  };

  const getPostColor = (type: string) => {
    switch (type) {
      case "achievement": return "text-success";
      case "question": return "text-primary";
      case "resource": return "text-chart-3";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Community</h1>
          <p className="text-muted-foreground mt-1">
            Connect, learn, and grow with fellow career builders
          </p>
        </div>
        <Button className="flex items-center space-x-2">
          <MessageSquare className="w-4 h-4" />
          <span>Create Post</span>
        </Button>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">{communityStats.totalMembers.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Total Members</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-2/10 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-chart-2" />
              </div>
              <div>
                <div className="text-2xl font-bold">{communityStats.activeToday.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Active Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-3/10 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-chart-3" />
              </div>
              <div>
                <div className="text-2xl font-bold">{communityStats.postsToday}</div>
                <div className="text-sm text-muted-foreground">Posts Today</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-chart-4/10 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-chart-4" />
              </div>
              <div>
                <div className="text-2xl font-bold">95%</div>
                <div className="text-sm text-muted-foreground">Help Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Feed */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Recent Posts</h2>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">Latest</Button>
              <Button variant="ghost" size="sm">Popular</Button>
              <Button variant="ghost" size="sm">Following</Button>
            </div>
          </div>

          {communityPosts.map((post) => {
            const PostIcon = getPostIcon(post.type);
            return (
              <Card key={post.id} className="hover-lift">
                <CardContent className="p-6">
                  {/* Post Header */}
                  <div className="flex items-start space-x-3 mb-4">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={post.author.avatar || undefined} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                        {post.author.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{post.author.name}</span>
                        <Badge variant="outline" className="text-xs">
                          Level {post.author.level}
                        </Badge>
                        <div className={`w-4 h-4 ${getPostColor(post.type)}`}>
                          <PostIcon className="w-4 h-4" />
                        </div>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {post.author.title} • {post.timestamp}
                      </div>
                    </div>
                  </div>

                  {/* Post Content */}
                  <div className="mb-4">
                    <p className="text-sm leading-relaxed">{post.content}</p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {post.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        #{tag.replace(' ', '').toLowerCase()}
                      </Badge>
                    ))}
                  </div>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-border">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-primary transition-colors">
                        <Share className="w-4 h-4" />
                        <span>{post.shares}</span>
                      </button>
                    </div>
                    <Button size="sm" variant="ghost">
                      Reply
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Categories */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Popular Categories</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {categories.map((category) => (
                <div key={category.name} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <category.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{category.name}</div>
                    <div className="text-xs text-muted-foreground">{category.posts} posts</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Top Contributors */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Contributors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {communityStats.topContributors.map((contributor, index) => (
                <div key={contributor.name} className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center text-xs font-medium text-primary">
                    {index + 1}
                  </div>
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className="bg-muted text-xs">
                      {contributor.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{contributor.name}</div>
                    <div className="text-xs text-muted-foreground">{contributor.points} points</div>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {contributor.badge}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <HelpCircle className="w-4 h-4 mr-2" />
                Ask a Question
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Award className="w-4 h-4 mr-2" />
                Share Achievement
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <BookOpen className="w-4 h-4 mr-2" />
                Start Study Group
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}