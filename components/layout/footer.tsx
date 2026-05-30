import { Badge } from "@/components/ui/badge"
import { Container } from "@/components/layout/container"
import { Separator } from "@/components/ui/separator"
import { APP_NAME } from "@/lib/constants"

const TECH_STACK = ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "ShadcnUI"]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t bg-background">
      <Container>
        <div className="py-8">
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <p className="text-sm text-muted-foreground">
              © {year} {APP_NAME}. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-1.5">
              {TECH_STACK.map((tech) => (
                <Badge key={tech} variant="secondary" className="text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
          <Separator className="my-4" />
          <p className="text-center text-xs text-muted-foreground">
            빠른 웹 개발 시작을 위한 모던 스타터킷
          </p>
        </div>
      </Container>
    </footer>
  )
}
