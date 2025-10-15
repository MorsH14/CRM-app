import { type LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface KpiCardProps {
  icon: LucideIcon
  label: string
  value: string
  change: string
  isPositive: boolean
}

export function KpiCard({ icon: Icon, label, value, change, isPositive }: KpiCardProps) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 transition-all hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-start justify-between mb-4">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="text-primary" size={24} />
        </div>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>
      </div>
      <div className="space-y-2">
        <p className="text-3xl font-bold text-foreground">{value}</p>
        <div className="flex items-center gap-1">
          {isPositive ? (
            <TrendingUp className="text-primary" size={14} />
          ) : (
            <TrendingDown className="text-destructive" size={14} />
          )}
          <span className={cn("text-sm font-medium", isPositive ? "text-primary" : "text-destructive")}>{change}</span>
          <span className="text-sm text-muted-foreground">vs last week</span>
        </div>
      </div>
    </div>
  )
}
