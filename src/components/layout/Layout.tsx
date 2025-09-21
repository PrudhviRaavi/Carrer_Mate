import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar";
import { cn } from "@/lib/utils";

interface LayoutProps {
  className?: string;
}

export function Layout({ className }: LayoutProps) {
  const [isLowDataMode, setIsLowDataMode] = useState(false);
  const [language, setLanguage] = useState("en");

  return (
    <div className={cn("min-h-screen bg-background", isLowDataMode && "low-data", className)}>
      <Navbar
        isLowDataMode={isLowDataMode}
        onToggleLowData={() => setIsLowDataMode(!isLowDataMode)}
        language={language}
        onLanguageChange={setLanguage}
      />
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}