import type { Metadata } from "next"
import { Users, TrendingUp, ShoppingCart, DollarSign, Activity } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = { title: "대시보드" }

const STATS = [
  { label: "총 사용자", value: "12,543", change: "+12%", icon: Users, trend: "up" },
  { label: "이번 달 매출", value: "₩4,820,000", change: "+8.2%", icon: DollarSign, trend: "up" },
  { label: "신규 주문", value: "348", change: "-3.1%", icon: ShoppingCart, trend: "down" },
  { label: "전환율", value: "3.24%", change: "+0.5%", icon: TrendingUp, trend: "up" },
]

const ACTIVITIES = [
  { user: "김민준", action: "새 계정 등록", time: "방금 전", initials: "김민" },
  { user: "이서연", action: "주문 #1892 완료", time: "5분 전", initials: "이서" },
  { user: "박지호", action: "상품 리뷰 작성", time: "12분 전", initials: "박지" },
  { user: "최수아", action: "비밀번호 변경", time: "1시간 전", initials: "최수" },
  { user: "정도윤", action: "구독 결제 완료", time: "2시간 전", initials: "정도" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">서비스 현황을 한눈에 확인하세요.</p>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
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
                <p
                  className={`mt-1 text-xs ${
                    stat.trend === "up" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {stat.change} 지난달 대비
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Separator />

      {/* 최근 활동 + Tabs */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
            <CardDescription>최근 발생한 사용자 활동 내역입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {ACTIVITIES.map((activity, i) => (
                <li key={i} className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs">{activity.initials}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{activity.user}</p>
                    <p className="text-xs text-muted-foreground truncate">{activity.action}</p>
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">{activity.time}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>기간별 통계</CardTitle>
            <CardDescription>기간을 선택하여 데이터를 확인하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="week">
              <TabsList className="mb-4">
                <TabsTrigger value="today">오늘</TabsTrigger>
                <TabsTrigger value="week">이번 주</TabsTrigger>
                <TabsTrigger value="month">이번 달</TabsTrigger>
              </TabsList>
              <TabsContent value="today">
                <div className="space-y-3">
                  {["페이지뷰: 1,204", "신규 방문자: 342", "이탈률: 42.3%", "평균 체류 시간: 3m 14s"].map(
                    (item) => (
                      <div key={item} className="flex items-center gap-2">
                        <Activity className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </TabsContent>
              <TabsContent value="week">
                <div className="space-y-3">
                  {["페이지뷰: 8,920", "신규 방문자: 2,104", "이탈률: 39.7%", "평균 체류 시간: 3m 42s"].map(
                    (item) => (
                      <div key={item} className="flex items-center gap-2">
                        <Activity className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </TabsContent>
              <TabsContent value="month">
                <div className="space-y-3">
                  {["페이지뷰: 38,542", "신규 방문자: 9,210", "이탈률: 37.1%", "평균 체류 시간: 4m 05s"].map(
                    (item) => (
                      <div key={item} className="flex items-center gap-2">
                        <Activity className="h-3 w-3 text-muted-foreground" />
                        <span className="text-sm">{item}</span>
                      </div>
                    )
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* 빠른 액션 */}
      <Card>
        <CardHeader>
          <CardTitle>상태 현황</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Badge variant="default">서버 정상</Badge>
            <Badge variant="secondary">DB 연결됨</Badge>
            <Badge variant="outline">캐시 활성</Badge>
            <Badge variant="secondary">API v2.1</Badge>
            <Badge variant="outline">CDN 활성</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
