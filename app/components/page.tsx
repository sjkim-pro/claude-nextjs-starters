import type { Metadata } from "next"
import { Bell, Check, Info, AlertTriangle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Skeleton } from "@/components/ui/skeleton"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Container } from "@/components/layout/container"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export const metadata: Metadata = { title: "컴포넌트 쇼케이스" }

function SectionHeader({ tier, title, description }: { tier: string; title: string; description: string }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-1">
        <Badge variant="outline" className="text-xs font-mono">
          {tier}
        </Badge>
        <h2 className="text-xl font-bold">{title}</h2>
      </div>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  )
}

export default function ComponentsPage() {
  return (
    <Container className="py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight mb-2">컴포넌트 쇼케이스</h1>
        <p className="text-muted-foreground">
          스타터킷에 포함된 모든 UI 컴포넌트를 계층별로 확인하세요.
        </p>
      </div>

      <div className="space-y-16">
        {/* ─── Tier 1: Primitives ─── */}
        <section>
          <SectionHeader
            tier="Tier 1"
            title="Primitives"
            description="어떤 UI에도 필요한 가장 기본적인 구성 요소"
          />

          {/* Button */}
          <div className="space-y-4 mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Button</h3>
            <div className="flex flex-wrap gap-2">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button size="xs">XSmall</Button>
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon"><Bell className="h-4 w-4" /></Button>
              <Button disabled>Disabled</Button>
            </div>
          </div>

          {/* Badge */}
          <div className="space-y-3 mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Badge</h3>
            <div className="flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="destructive">Destructive</Badge>
            </div>
          </div>

          {/* Avatar */}
          <div className="space-y-3 mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Avatar</h3>
            <div className="flex flex-wrap items-center gap-3">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                <AvatarFallback>SC</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>김민</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
            </div>
          </div>

          {/* Skeleton */}
          <div className="space-y-3 mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Skeleton</h3>
            <div className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-48" />
                <Skeleton className="h-4 w-32" />
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-3 mb-8">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Progress</h3>
            <div className="space-y-2 max-w-sm">
              <Progress value={25} />
              <Progress value={60} />
              <Progress value={90} />
            </div>
          </div>
        </section>

        <Separator />

        {/* ─── Tier 2: Feedback ─── */}
        <section>
          <SectionHeader
            tier="Tier 2"
            title="Feedback"
            description="사용자에게 시스템 상태와 정보를 전달하는 컴포넌트"
          />

          {/* Alert */}
          <div className="space-y-3 mb-8 max-w-2xl">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Alert</h3>
            <Alert>
              <Info className="h-4 w-4" />
              <AlertTitle>안내</AlertTitle>
              <AlertDescription>시스템 점검이 2026-06-01 새벽 2시에 예정되어 있습니다.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>오류 발생</AlertTitle>
              <AlertDescription>요청을 처리하는 중 오류가 발생했습니다. 다시 시도해주세요.</AlertDescription>
            </Alert>
          </div>

          {/* Tabs (데모) */}
          <div className="space-y-3 mb-8 max-w-md">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Tabs</h3>
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">계정</TabsTrigger>
                <TabsTrigger value="tab2">비밀번호</TabsTrigger>
                <TabsTrigger value="tab3">알림</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1" className="pt-2 text-sm text-muted-foreground">
                계정 정보를 여기서 관리합니다.
              </TabsContent>
              <TabsContent value="tab2" className="pt-2 text-sm text-muted-foreground">
                비밀번호 변경 폼이 여기 들어갑니다.
              </TabsContent>
              <TabsContent value="tab3" className="pt-2 text-sm text-muted-foreground">
                알림 수신 설정을 여기서 변경합니다.
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <Separator />

        {/* ─── Tier 3: Form Controls ─── */}
        <section>
          <SectionHeader
            tier="Tier 3"
            title="Form Controls"
            description="사용자 입력을 수집하는 폼 제어 컴포넌트"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="email-demo">이메일</Label>
              <Input id="email-demo" type="email" placeholder="hello@example.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="select-demo">역할 선택</Label>
              <Select>
                <SelectTrigger id="select-demo">
                  <SelectValue placeholder="역할을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">관리자</SelectItem>
                  <SelectItem value="editor">편집자</SelectItem>
                  <SelectItem value="viewer">뷰어</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label>옵션</Label>
              <div className="flex items-center gap-2">
                <Checkbox id="check1" />
                <Label htmlFor="check1" className="font-normal cursor-pointer">이메일 수신 동의</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="check2" defaultChecked />
                <Label htmlFor="check2" className="font-normal cursor-pointer">SMS 수신 동의</Label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message-demo">메시지</Label>
              <Textarea id="message-demo" placeholder="내용을 입력하세요..." rows={3} />
            </div>

            <div className="space-y-3">
              <Label>토글 스위치</Label>
              <div className="flex items-center gap-2">
                <Switch id="sw1" />
                <Label htmlFor="sw1" className="font-normal cursor-pointer">알림 켜기</Label>
              </div>
              <div className="flex items-center gap-2">
                <Switch id="sw2" defaultChecked />
                <Label htmlFor="sw2" className="font-normal cursor-pointer">자동 저장</Label>
              </div>
            </div>
          </div>
        </section>

        <Separator />

        {/* ─── Tier 4: Composite ─── */}
        <section>
          <SectionHeader
            tier="Tier 4"
            title="Composite"
            description="여러 Primitive가 조합된 고수준 UI 패턴"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>기본 카드</CardTitle>
                <CardDescription>카드 설명이 여기 들어갑니다.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  카드는 관련 정보를 하나의 컨테이너에 묶어서 보여줄 때 사용합니다.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>상태 카드</CardTitle>
                  <Badge>활성</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">사용량</span>
                  <span className="font-medium">72%</span>
                </div>
                <Progress value={72} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>액션 카드</CardTitle>
                <CardDescription>버튼이 포함된 카드 예시입니다.</CardDescription>
              </CardHeader>
              <CardContent className="flex gap-2">
                <Button size="sm">
                  <Check className="mr-1 h-3 w-3" /> 승인
                </Button>
                <Button size="sm" variant="outline">
                  <X className="mr-1 h-3 w-3" /> 거절
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Accordion */}
          <div className="max-w-xl">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Accordion</h3>
            <Accordion type="single" collapsible>
              <AccordionItem value="item-1">
                <AccordionTrigger>next-themes란 무엇인가요?</AccordionTrigger>
                <AccordionContent>
                  next-themes는 Next.js 앱에서 SSR-safe하게 다크/라이트 모드를 지원하는 라이브러리입니다.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>react-hook-form을 왜 사용하나요?</AccordionTrigger>
                <AccordionContent>
                  비제어 컴포넌트 방식으로 불필요한 리렌더링을 최소화하여 높은 성능의 폼을 만들 수 있습니다.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>ShadcnUI는 어떤 스타일인가요?</AccordionTrigger>
                <AccordionContent>
                  이 스타터킷은 radix-nova 스타일을 사용하며, CSS 변수 기반 테마로 손쉽게 커스터마이징할 수 있습니다.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </div>
    </Container>
  )
}
