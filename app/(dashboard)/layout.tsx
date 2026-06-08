import { AppSidebar } from "@/layout/app-sidebar"

import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/animate-ui/components/radix/sidebar"

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-4 border-b border-sidebar-border/50 bg-background px-4">
          <SidebarTrigger />
          <div className="flex-1" />
        </header>
        <main className="flex-1 overflow-auto bg-canvas-soft">
          <div className="mx-auto max-w-5xl p-6">{children}</div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
