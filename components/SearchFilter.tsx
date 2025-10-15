"use client"

import { Search, Filter, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface SearchFilterProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  statusFilter: "All" | "Active" | "Paused"
  onStatusFilterChange: (status: "All" | "Active" | "Paused") => void
}

export function SearchFilter({ searchQuery, onSearchChange, statusFilter, onStatusFilterChange }: SearchFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
        <input
          type="text"
          placeholder="Search by name"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-all"
        />
      </div>
      <div className="flex gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="bg-card border-border hover:bg-secondary text-foreground">
              <Filter size={18} className="mr-2" />
              Filter
              {statusFilter !== "All" && (
                <span className="ml-2 px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full">{statusFilter}</span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="bg-card border-border text-foreground">
            <DropdownMenuItem onClick={() => onStatusFilterChange("All")}>All Statuses</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusFilterChange("Active")}>Active</DropdownMenuItem>
            <DropdownMenuItem onClick={() => onStatusFilterChange("Paused")}>Paused</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button variant="outline" className="bg-card border-border hover:bg-secondary text-foreground">
          <Plus size={18} className="mr-2" />
          New Filter
        </Button>
      </div>
    </div>
  )
}
