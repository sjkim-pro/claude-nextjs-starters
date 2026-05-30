import type { LucideIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatCardProps {
  label: string
  value: string
  change: string
  trend: "good" | "bad"
  icon: LucideIcon
  compareLabel?: string
}

export function StatCard({
  label,
  value,
  change,
  trend,
  icon: Icon,
  compareLabel = "지난달 대비",
}: StatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
        <p
          className={cn(
            "mt-1 text-xs",
            trend === "good"
              ? "text-green-600 dark:text-green-400"
              : "text-red-600 dark:text-red-400"
          )}
        >
          {change} {compareLabel}
        </p>
      </CardContent>
    </Card>
  )
}
