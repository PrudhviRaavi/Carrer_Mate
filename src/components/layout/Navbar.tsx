import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  Zap, 
  Globe,
  Wifi,
  WifiOff,
  Target,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  user?: {
    name: string;
    xp: number;
    level: number;
    avatar?: string;
  };
  isLowDataMode?: boolean;
  onToggleLowData?: () => void;
  language?: string;
  onLanguageChange?: (lang: string) => void;
}

export function Navbar({ 
  user = { name: "Aman", xp: 1340, level: 4 },
  isLowDataMode = false,
  onToggleLowData,
  language = "en",
  onLanguageChange
}: NavbarProps) {
  const location = useLocation();
  const [showSearch, setShowSearch] = useState(false);

  const navigationItems = [
    { name: "Dashboard", href: "/" },
    { name: "Careers", href: "/careers" },
    { name: "Skills", href: "/skills" },
    { name: "Projects", href: "/projects" },
    { name: "Mentors", href: "/mentors" },
    { name: "Community", href: "/community" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="relative w-10 h-10 bg-gradient-to-br from-primary via-chart-2 to-navy rounded-xl flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-xl"></div>
              <div className="relative flex items-center justify-center">
                <Target className="w-4 h-4 text-white mr-1" />
                <TrendingUp className="w-3 h-3 text-white/80" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl text-foreground tracking-tight">CareerMate</span>
              <span className="text-xs text-muted-foreground -mt-1">Your Career Companion</span>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive(item.href)
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* XP Badge */}
            <div className="hidden sm:flex items-center space-x-2">
              <Badge variant="secondary" className="bg-xp-gold/10 text-xp-gold border-xp-gold/20">
                <Zap className="w-3 h-3 mr-1" />
                {user.xp} XP
              </Badge>
              <span className="text-sm text-muted-foreground">Level {user.level}</span>
            </div>

            {/* Search */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSearch(!showSearch)}
              className="p-2"
            >
              <Search className="w-4 h-4" />
            </Button>

            {/* Low Data Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleLowData}
              className="p-2"
              title={isLowDataMode ? "Disable low-data mode" : "Enable low-data mode"}
            >
              {isLowDataMode ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
            </Button>

            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => onLanguageChange?.(e.target.value)}
              className="text-sm bg-transparent border border-border rounded-md px-2 py-1"
            >
              <option value="en">EN</option>
              <option value="hi">हिं</option>
              <option value="ta">த</option>
              <option value="te">తె</option>
              <option value="bn">বা</option>
            </select>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="p-2 relative">
              <Bell className="w-4 h-4" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></div>
            </Button>

            {/* User Avatar */}
            <div className="flex items-center space-x-2">
              <Avatar className="w-8 h-8">
                <AvatarImage src={user.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                  {user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <span className="hidden sm:block text-sm font-medium">{user.name}</span>
            </div>
          </div>
        </div>

        {/* Search Bar (Expandable) */}
        {showSearch && (
          <div className="pb-4">
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search careers, skills, mentors..."
                  className="w-full pl-10 pr-4 py-2 bg-muted rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}