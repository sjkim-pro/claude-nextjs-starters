import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "설정" }

const SETTING_SECTIONS = [
  {
    title: "일반",
    description: "서비스 기본 정보를 관리합니다.",
    items: [
      { label: "서비스 이름", value: "Next Starter", type: "text" },
      { label: "서비스 URL", value: "https://next-starter.dev", type: "text" },
      { label: "언어", value: "한국어", type: "select" },
      { label: "시간대", value: "Asia/Seoul (UTC+9)", type: "select" },
    ],
  },
  {
    title: "알림",
    description: "알림 수신 방법을 설정합니다.",
    items: [
      { label: "이메일 알림", value: "활성", type: "toggle" },
      { label: "SMS 알림", value: "비활성", type: "toggle" },
      { label: "푸시 알림", value: "활성", type: "toggle" },
      { label: "주간 리포트", value: "활성", type: "toggle" },
    ],
  },
  {
    title: "보안",
    description: "계정 보안 옵션을 관리합니다.",
    items: [
      { label: "2단계 인증", value: "비활성", type: "toggle" },
      { label: "세션 타임아웃", value: "30분", type: "select" },
      { label: "IP 화이트리스트", value: "미설정", type: "text" },
      { label: "마지막 로그인", value: "2026-05-30 09:12", type: "readonly" },
    ],
  },
  {
    title: "API",
    description: "API 키 및 연동 설정입니다.",
    items: [
      { label: "API 버전", value: "v2.1", type: "readonly" },
      { label: "API 키", value: "sk-••••••••••••4a2f", type: "secret" },
      { label: "요청 제한 (분당)", value: "1,000건", type: "readonly" },
      { label: "Webhook URL", value: "미설정", type: "text" },
    ],
  },
]

const TYPE_BADGE: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  활성: "secondary",
  비활성: "outline",
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">설정</h1>
        <p className="text-muted-foreground">서비스 환경을 구성하세요.</p>
      </div>

      <div className="space-y-6">
        {SETTING_SECTIONS.map((section, i) => (
          <div key={section.title}>
            {i > 0 && <Separator className="mb-6" />}
            <Card>
              <CardHeader>
                <CardTitle>{section.title}</CardTitle>
                <CardDescription>{section.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="divide-y">
                  {section.items.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                    >
                      <span className="text-sm font-medium">{item.label}</span>
                      {item.type === "toggle" ? (
                        <Badge variant={TYPE_BADGE[item.value] ?? "outline"}>
                          {item.value}
                        </Badge>
                      ) : (
                        <span
                          className={cn(
                            "text-sm",
                            item.type === "readonly" || item.type === "secret"
                              ? "text-muted-foreground font-mono"
                              : "text-foreground"
                          )}
                        >
                          {item.value}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
