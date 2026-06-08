import { AppSidebar } from "@/layout/app-sidebar"
import { DashboardContainer } from "@/layout/dashboard-container"
import { DashboardHeader } from "@/layout/dashboard-header"

import {
  SidebarInset,
  SidebarProvider,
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
        <DashboardHeader />
        <main className="flex-1 overflow-auto bg-canvas-soft">
          <DashboardContainer>{children}</DashboardContainer>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
