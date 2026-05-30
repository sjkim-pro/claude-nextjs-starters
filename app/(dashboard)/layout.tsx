import { Sidebar } from "@/components/layout/sidebar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-[calc(100vh-var(--header-height))]">
      <Sidebar />
      <div className="flex-1 overflow-y-auto p-6">{children}</div>
    </div>
  )
}
