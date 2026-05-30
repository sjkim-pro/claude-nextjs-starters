import type { Metadata } from "next"
import { Users, UserCheck, UserX, Clock } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = { title: "사용자 | Next Starter" }

const STATS = [
  { label: "전체 사용자", value: "12,543", icon: Users, change: "+12%", trend: "up" },
  { label: "활성 사용자", value: "8,921", icon: UserCheck, change: "+8.4%", trend: "up" },
  { label: "비활성 사용자", value: "3,622", icon: UserX, change: "-2.1%", trend: "down" },
  { label: "신규 가입 (오늘)", value: "47", icon: Clock, change: "+3", trend: "up" },
]

const USERS = [
  { name: "김민준", email: "kimmin@example.com", role: "관리자", status: "active", initials: "김민", joined: "2026-01-15" },
  { name: "이서연", email: "leeseo@example.com", role: "사용자", status: "active", initials: "이서", joined: "2026-02-03" },
  { name: "박지호", email: "parkji@example.com", role: "사용자", status: "active", initials: "박지", joined: "2026-02-18" },
  { name: "최수아", email: "choisu@example.com", role: "사용자", status: "inactive", initials: "최수", joined: "2026-03-07" },
  { name: "정도윤", email: "jungdo@example.com", role: "에디터", status: "active", initials: "정도", joined: "2026-03-22" },
  { name: "한지민", email: "hanjm@example.com", role: "사용자", status: "active", initials: "한지", joined: "2026-04-10" },
  { name: "오세훈", email: "ohse@example.com", role: "사용자", status: "inactive", initials: "오세", joined: "2026-04-29" },
  { name: "윤채원", email: "yoonch@example.com", role: "에디터", status: "active", initials: "윤채", joined: "2026-05-14" },
]

const ROLE_COLORS: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  관리자: "default",
  에디터: "secondary",
  사용자: "outline",
}

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">사용자</h1>
        <p className="text-muted-foreground">등록된 사용자를 관리하세요.</p>
      </div>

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
                    stat.trend === "up"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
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

      <Card>
        <CardHeader>
          <CardTitle>사용자 목록</CardTitle>
          <CardDescription>전체 {USERS.length}명의 사용자가 등록되어 있습니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {USERS.map((user) => (
              <div
                key={user.email}
                className="flex items-center gap-4 rounded-lg border p-3 transition-colors hover:bg-muted/50"
              >
                <Avatar className="h-9 w-9 shrink-0">
                  <AvatarFallback className="text-xs">{user.initials}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{user.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                </div>
                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <Badge variant={ROLE_COLORS[user.role] ?? "outline"}>{user.role}</Badge>
                  <Badge variant={user.status === "active" ? "secondary" : "destructive"}>
                    {user.status === "active" ? "활성" : "비활성"}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground shrink-0 hidden md:block">
                  {user.joined}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
