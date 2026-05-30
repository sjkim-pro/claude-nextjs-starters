# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

```bash
npm run dev      # 개발 서버 (http://localhost:3000)
npm run build    # 프로덕션 빌드
npm run start    # 프로덕션 서버
npm run lint     # ESLint 검사
```

테스트 프레임워크는 설정되어 있지 않다.

## 기술 스택

- **Next.js 16.2.6** (App Router, Turbopack) — 학습 데이터의 Next.js와 API가 다를 수 있음. 코드 작성 전 `node_modules/next/dist/docs/`의 관련 가이드를 먼저 확인할 것
- **React 19**, **TypeScript 5** (strict mode)
- **Tailwind CSS 4** — `tailwind.config.*` 파일 없음. 설정은 `app/globals.css`의 `@theme` 블록에서 CSS 변수로 관리
- **ShadcnUI** (style: `radix-nova`) — 컴포넌트를 추가할 때 `npx shadcn add <component>` 사용
- **Zod + React Hook Form** — 모든 폼 유효성 검사에 사용
- **next-themes** — SSR-safe 다크/라이트 모드
- **Sonner** — 토스트 알림 (`<Toaster>` 루트 레이아웃에 등록됨)

## 아키텍처

### 라우트 구조

```
app/
├── layout.tsx              # 루트 레이아웃 — ThemeProvider, Header, Footer, Toaster 전역 등록
├── page.tsx                # /
├── not-found.tsx           # 404
├── components/page.tsx     # /components
└── (dashboard)/            # 라우트 그룹 (URL에 미포함)
    ├── layout.tsx          # 사이드바 + 콘텐츠 2단 레이아웃
    └── dashboard/
        ├── page.tsx        # /dashboard
        ├── analytics/      # /dashboard/analytics
        ├── users/          # /dashboard/users
        └── settings/       # /dashboard/settings
```

`(dashboard)` 라우트 그룹은 URL을 바꾸지 않고 대시보드 전용 레이아웃(사이드바)을 적용한다. 새 대시보드 페이지는 `app/(dashboard)/dashboard/` 하위에 추가한다.

### 컴포넌트 구분

- **서버 컴포넌트 (기본)**: `app/` 하위 페이지·레이아웃, `components/layout/footer.tsx`, `components/layout/container.tsx`
- **클라이언트 컴포넌트** (`"use client"` 선언): `usePathname`·`matchMedia`·`localStorage` 등 브라우저 API나 상태를 사용하는 컴포넌트 (`header.tsx`, `sidebar.tsx`, `theme-toggle.tsx`, 모든 훅)

### 경로 별칭

`tsconfig.json`에서 `@/*` → 프로젝트 루트로 매핑됨. 상대 경로 대신 항상 `@/` 사용.

```ts
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { APP_NAME, SIDEBAR_LINKS } from "@/lib/constants"
```

### 핵심 유틸리티

| 파일 | 역할 |
|------|------|
| `lib/utils.ts` | `cn()` — clsx + tailwind-merge 결합 함수 |
| `lib/constants.ts` | `APP_NAME`, `NAV_LINKS`, `SIDEBAR_LINKS` (아이콘 포함 타입 정의) |
| `lib/validations.ts` | Zod 스키마 (`loginSchema`, `registerSchema`, `contactSchema`) |
| `hooks/use-mobile.ts` | 768px 기준 모바일 감지 (`useIsMobile`) |
| `hooks/use-local-storage.ts` | 제네릭 localStorage 상태 (`useLocalStorage<T>`) |

### 테마 시스템

색상은 `app/globals.css`의 `:root` / `.dark` 블록에서 OKLCH 색상 공간으로 정의된 CSS 변수로 관리. `@theme inline` 블록이 이 변수들을 Tailwind 유틸리티로 매핑한다. 새 색상 토큰을 추가할 때 두 블록 모두 수정해야 한다.

### ShadcnUI 컴포넌트 추가

`components.json`의 alias 설정에 따라 컴포넌트는 `components/ui/`에 설치된다.

```bash
npx shadcn add <component-name>
```
