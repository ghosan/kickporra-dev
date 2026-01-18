"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Trophy, Target, TrendingUp } from "lucide-react"

interface StatsCardProps {
  title: string
  value: string | number
  description?: string
  icon?: "trophy" | "target" | "trending"
  className?: string
}

const iconMap = {
  trophy: Trophy,
  target: Target,
  trending: TrendingUp,
}

export function StatsCard({ title, value, description, icon = "trophy", className }: StatsCardProps) {
  const Icon = iconMap[icon]

  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {description && (
          <CardDescription className="mt-1">{description}</CardDescription>
        )}
      </CardContent>
    </Card>
  )
}
