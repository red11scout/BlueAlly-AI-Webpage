import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Target, 
  Search, 
  Zap, 
  BarChart3, 
  DollarSign, 
  Trophy,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home", icon: LayoutDashboard },
    { path: "/strategy", label: "1. Strategy", icon: Target },
    { path: "/friction", label: "2. Friction", icon: Search },
    { path: "/workflows", label: "3. Workflows", icon: Zap },
    { path: "/primitives", label: "4. AI Primitives", icon: Zap },
    { path: "/kpis", label: "5. KPIs", icon: BarChart3 },
    { path: "/impact", label: "6. Impact", icon: DollarSign },
    { path: "/prioritize", label: "7. Prioritize", icon: Trophy },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border bg-card/80 backdrop-blur-md sticky top-0 z-50">
        <div className="font-bold text-xl tracking-tight text-primary">BlueAlly AI</div>
        <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-sm pt-20 px-6 animate-in fade-in slide-in-from-top-5">
          <nav className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <div 
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg text-lg font-medium transition-colors",
                    location === item.path 
                      ? "bg-primary/10 text-primary" 
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  )}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </div>
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Desktop Sidebar Rail */}
      <aside className="hidden md:flex flex-col w-64 border-r border-border bg-card/50 backdrop-blur-xl sticky top-0 h-screen overflow-y-auto">
        <div className="p-6 border-b border-border/50">
          <div className="font-bold text-2xl tracking-tighter text-primary flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
              <Zap className="h-5 w-5 fill-current" />
            </div>
            BlueAlly
          </div>
          <div className="text-xs font-mono text-muted-foreground mt-2 tracking-widest uppercase">
            AI Workshop
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <div 
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-200 group",
                  location === item.path 
                    ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" 
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                <item.icon className={cn(
                  "h-4 w-4 transition-colors",
                  location === item.path ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
                )} />
                {item.label}
                {location === item.path && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                )}
              </div>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-border/50">
          <div className="bg-muted/50 rounded-lg p-3 text-xs text-muted-foreground">
            <div className="font-semibold text-foreground mb-1">Progress</div>
            <div className="w-full bg-background rounded-full h-1.5 mb-2 overflow-hidden">
              <div 
                className="bg-secondary h-full transition-all duration-500" 
                style={{ width: `${(navItems.findIndex(i => i.path === location) + 1) / navItems.length * 100}%` }}
              />
            </div>
            Step {navItems.findIndex(i => i.path === location) + 1} of {navItems.length}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden">
        <div className="container py-8 md:py-12 max-w-6xl animate-in fade-in duration-500 slide-in-from-bottom-4">
          {children}
        </div>
      </main>
    </div>
  );
}
