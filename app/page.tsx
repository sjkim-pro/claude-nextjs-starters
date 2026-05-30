import Link from "next/link"
import {
  Zap,
  Layers,
  Palette,
  Shield,
  ArrowRight,
  ExternalLink,
  Code2,
  Smartphone,
  Moon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/layout/container"
import { Separator } from "@/components/ui/separator"
import { APP_NAME, APP_DESCRIPTION } from "@/lib/constants"

const FEATURES = [
  {
    icon: Zap,
    title: "Next.js 16 App Router",
    description:
      "최신 App Router 기반의 서버 컴포넌트, 스트리밍, 병렬 라우트를 활용한 고성능 아키텍처.",
    badges: ["Server Components", "Streaming", "Turbopack"],
  },
  {
    icon: Palette,
    title: "Tailwind CSS v4 + ShadcnUI",
    description:
      "CSS 변수 기반 디자인 시스템과 24개의 Radix UI 기반 접근성 컴포넌트를 즉시 사용 가능.",
    badges: ["CSS Variables", "Dark Mode", "Accessible"],
  },
  {
    icon: Shield,
    title: "TypeScript + Zod",
    description:
      "엄격한 타입 시스템과 Zod 스키마 기반 런타임 유효성 검사로 안전한 코드 작성.",
    badges: ["Strict Mode", "Type-safe", "Runtime Validation"],
  },
  {
    icon: Layers,
    title: "react-hook-form",
    description:
      "비제어 컴포넌트 방식으로 렌더링 최소화. Zod 리졸버로 폼 유효성 검사를 선언적으로 처리.",
    badges: ["Uncontrolled", "Performant", "Zod Integration"],
  },
  {
    icon: Moon,
    title: "next-themes 다크모드",
    description:
      "SSR-safe 다크/라이트/시스템 테마 전환. 새로고침 후에도 선택한 테마가 유지됨.",
    badges: ["SSR-safe", "System Theme", "Persistent"],
  },
  {
    icon: Smartphone,
    title: "반응형 레이아웃",
    description:
      "모바일 우선 설계. Sheet 컴포넌트 기반 모바일 네비게이션과 대시보드 사이드바 포함.",
    badges: ["Mobile First", "Sheet Nav", "Dashboard"],
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero 섹션 */}
      <section className="py-20 md:py-32">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              <Code2 className="mr-1 h-3 w-3" />
              Next.js 16 · React 19 · TypeScript
            </Badge>
            <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              {APP_NAME}
            </h1>
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">{APP_DESCRIPTION}</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/components">
                  컴포넌트 살펴보기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  대시보드 데모
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <Separator />

      {/* Features 섹션 */}
      <section className="py-20">
        <Container>
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold tracking-tight">기술 스택</h2>
            <p className="text-muted-foreground">
              검증된 라이브러리만 선별하여 구성된 프로덕션 레디 스타터킷
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => {
              const Icon = feature.icon
              return (
                <Card key={feature.title} className="transition-shadow hover:shadow-md">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-1.5">
                      {feature.badges.map((badge) => (
                        <Badge key={badge} variant="outline" className="text-xs">
                          {badge}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </Container>
      </section>

      <Separator />

      {/* CTA 섹션 */}
      <section className="py-20 bg-muted/50">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">지금 바로 시작하세요</h2>
            <p className="mb-8 text-muted-foreground">
              반복적인 초기 설정 없이 비즈니스 로직에만 집중하세요. 모든 기반은 이미 준비되어
              있습니다.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/components">
                  UI 컴포넌트 보기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard">대시보드 체험</Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}
