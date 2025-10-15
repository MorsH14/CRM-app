"use client"

import { useState } from "react"
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  Code,
  Link,
  LayoutGrid,
  FileText,
  Settings,
  HelpCircle,
  LogOut,
  Menu,
  X,
  Search,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "#" },
  { icon: TrendingUp, label: "Insights", href: "#" },
  { icon: Users, label: "Contacts", href: "#", active: true },
  { icon: Code, label: "Tools", href: "#" },
  { icon: Link, label: "Integration", href: "#" },
  { icon: LayoutGrid, label: "Layouts", href: "#" },
  { icon: FileText, label: "Reports", href: "#" },
]

const otherItems = [
  { icon: Settings, label: "Settings", href: "#" },
  { icon: HelpCircle, label: "Help Center", href: "#" },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 rounded-lg bg-sidebar text-sidebar-foreground"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen w-[260px] bg-sidebar border-r border-sidebar-border z-40 transition-transform duration-300 flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <div className="w-4 h-4 bg-white rounded-sm" />
          </div>
          <span className="text-foreground font-semibold text-lg">InnovaCraft</span>
        </div>

        {/* Search */}
        <div className="px-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
            <input
              type="text"
              placeholder="/"
              className="w-full bg-secondary/50 border border-border rounded-lg pl-9 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1">
          <div className="mb-4">
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Sections</p>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors relative group",
                  item.active
                    ? "text-foreground bg-secondary"
                    : "text-sidebar-foreground hover:text-foreground hover:bg-secondary/50",
                )}
              >
                {item.active && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-primary rounded-r" />
                )}
                <item.icon size={18} />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div>
            <p className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">Other</p>
            {otherItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                <item.icon size={18} />
                <span>{item.label}</span>
              </a>
            ))}
          </div>
        </nav>

        {/* Sign Out */}
        <div className="p-3 border-t border-sidebar-border">
          <button className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:text-foreground hover:bg-secondary/50 transition-colors w-full">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  )
}
