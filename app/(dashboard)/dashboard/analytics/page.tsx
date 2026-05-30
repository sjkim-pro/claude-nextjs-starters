import type { Metadata } from "next"
import { BarChart3, TrendingUp, Users, Eye, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = { title: "분석 | Next Starter" }

const PERIOD_STATS = {
  today: [
    { label: "페이지뷰", value: "1,204", icon: Eye, change: "+5.2%", trend: "up" },
    { label: "신규 방문자", value: "342", icon: Users, change: "+2.1%", trend: "up" },
    { label: "이탈률", value: "42.3%", icon: TrendingUp, change: "-1.2%", trend: "up" },
    { label: "평균 체류 시간", value: "3m 14s", icon: Clock, change: "+0.3%", trend: "up" },
  ],
  week: [
    { label: "페이지뷰", value: "8,920", icon: Eye, change: "+12.4%", trend: "up" },
    { label: "신규 방문자", value: "2,104", icon: Users, change: "+8.7%", trend: "up" },
    { label: "이탈률", value: "39.7%", icon: TrendingUp, change: "-2.5%", trend: "up" },
    { label: "평균 체류 시간", value: "3m 42s", icon: Clock, change: "+4.1%", trend: "up" },
  ],
  month: [
    { label: "페이지뷰", value: "38,542", icon: Eye, change: "+18.9%", trend: "up" },
    { label: "신규 방문자", value: "9,210", icon: Users, change: "+15.3%", trend: "up" },
    { label: "이탈률", value: "37.1%", icon: TrendingUp, change: "-4.8%", trend: "up" },
    { label: "평균 체류 시간", value: "4m 05s", icon: Clock, change: "+7.2%", trend: "up" },
  ],
}

const TOP_PAGES = [
  { path: "/", views: "12,543", bounce: "38.2%" },
  { path: "/dashboard", views: "8,921", bounce: "22.4%" },
  { path: "/components", views: "5,304", bounce: "45.1%" },
  { path: "/dashboard/analytics", views: "3,102", bounce: "31.7%" },
  { path: "/dashboard/users", views: "2,841", bounce: "28.9%" },
]

const TRAFFIC_SOURCES = [
  { source: "직접 방문", sessions: "4,521", percent: 36 },
  { source: "검색 엔진", sessions: "3,842", percent: 31 },
  { source: "소셜 미디어", sessions: "2,104", percent: 17 },
  { source: "이메일", sessions: "1,253", percent: 10 },
  { source: "기타", sessions: "740", percent: 6 },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">분석</h1>
        <p className="text-muted-foreground">트래픽과 사용자 행동 데이터를 확인하세요.</p>
      </div>

      <Tabs defaultValue="week">
        <TabsList>
          <TabsTrigger value="today">오늘</TabsTrigger>
          <TabsTrigger value="week">이번 주</TabsTrigger>
          <TabsTrigger value="month">이번 달</TabsTrigger>
        </TabsList>

        {(["today", "week", "month"] as const).map((period) => (
          <TabsContent key={period} value={period}>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-4">
              {PERIOD_STATS[period].map((stat) => {
                const Icon = stat.icon
                return (
                  <Card key={stat.label}>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-sm font-medium text-muted-foreground">
                        {stat.label}
                      </CardTitle>
                      <Icon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="mt-1 text-xs text-green-600 dark:text-green-400">
                        {stat.change} 전 기간 대비
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <Separator />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              인기 페이지
            </CardTitle>
            <CardDescription>가장 많이 방문한 페이지 목록입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {TOP_PAGES.map((page, i) => (
                <div key={page.path} className="flex items-center gap-3">
                  <span className="w-5 text-sm text-muted-foreground font-medium">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate font-mono">{page.path}</p>
                    <p className="text-xs text-muted-foreground">이탈률 {page.bounce}</p>
                  </div>
                  <Badge variant="secondary">{page.views}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              트래픽 소스
            </CardTitle>
            <CardDescription>방문자 유입 경로 분석입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {TRAFFIC_SOURCES.map((source) => (
                <div key={source.source} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{source.source}</span>
                    <span className="text-muted-foreground">{source.sessions} ({source.percent}%)</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${source.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
