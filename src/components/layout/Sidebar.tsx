import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Gauge,
  Accessibility,
  MousePointer,
  Sparkles,
  FileText,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
}

const navItems = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/performance", icon: Gauge, label: "Performance" },
  { to: "/accessibility", icon: Accessibility, label: "Accessibility" },
  { to: "/usability", icon: MousePointer, label: "Usability" },
  { to: "/ai-recommendations", icon: Sparkles, label: "AI Recommendations" },
  { to: "/reports", icon: FileText, label: "Reports" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

export function Sidebar({ isOpen }: SidebarProps) {
  return (
    <aside
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-4rem)] bg-[hsl(var(--sidebar-bg))] border-r border-border transition-all duration-300 z-20 overflow-y-auto",
        isOpen ? "w-64" : "w-0"
      )}
    >
      <nav className="p-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                "hover:bg-[hsl(var(--sidebar-hover))]",
                isActive
                  ? "bg-[hsl(var(--sidebar-active))] text-foreground font-medium"
                  : "text-muted-foreground"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span className="font-body whitespace-nowrap">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
