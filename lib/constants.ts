import {
  LayoutDashboard,
  Puzzle,
  Home,
  Settings,
  Users,
  BarChart3,
  type LucideIcon,
} from "lucide-react"

export const APP_NAME = "Next Starter"
export const APP_DESCRIPTION =
  "Next.js 16 + TypeScript + Tailwind CSS v4 + ShadcnUI 기반 모던 웹 스타터킷"

export const NAV_LINKS = [
  { href: "/", label: "홈" },
  { href: "/components", label: "컴포넌트" },
  { href: "/dashboard", label: "대시보드" },
]

export interface SidebarLink {
  href: string
  label: string
  icon: LucideIcon
}

export const SIDEBAR_LINKS: SidebarLink[] = [
  { href: "/dashboard", label: "대시보드", icon: LayoutDashboard },
  { href: "/dashboard/analytics", label: "분석", icon: BarChart3 },
  { href: "/dashboard/users", label: "사용자", icon: Users },
  { href: "/components", label: "컴포넌트", icon: Puzzle },
  { href: "/", label: "홈", icon: Home },
  { href: "/dashboard/settings", label: "설정", icon: Settings },
]
