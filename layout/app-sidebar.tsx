"use client"

import * as React from "react"
import Image from "next/image"
import { LayoutDashboard } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/animate-ui/components/radix/sidebar"
import { Caption, Text } from "@/components/common/typography"

import { sidebarData } from "./sidebar-data"

export function AppSidebar() {
  return (
    <Sidebar
      collapsible="icon"
      className="border-r border-sidebar-border bg-sidebar"
    >
      <SidebarHeader className="px-3 pt-4 pb-2 group-data-[collapsible=icon]:p-2">
        {/* Brand Logo Raw */}
        <div className="flex h-12 items-center justify-center overflow-hidden transition-all group-data-[collapsible=icon]:h-8">
          <Image
            src="/logos/h2t-logo.png"
            alt="H2T Logo"
            width={120}
            height={40}
            priority
            className="h-auto max-h-10 object-contain transition-all group-data-[collapsible=icon]:h-8 group-data-[collapsible=icon]:w-8"
          />
        </div>

        {/* Dashboard Button */}
        <SidebarMenu className="mt-2 group-data-[collapsible=icon]:mt-0">
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              isActive
              tooltip="Dashboard"
              className="bg-sidebar-accent group-data-[collapsible=icon]:justify-center"
            >
              <LayoutDashboard className="size-5 shrink-0" />
              <Text
                variant="button"
                color="inherit"
                className="font-semibold group-data-[collapsible=icon]:hidden"
              >
                Dashboard
              </Text>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* Sidebar Content: Navigation Groups */}
      <SidebarContent className="px-2 group-data-[collapsible=icon]:px-0">
        {sidebarData.navGroups.map((group, index) => (
          <SidebarGroup key={index} className="pt-2 pb-0">
            <SidebarGroupLabel className="px-2 pb-1 group-data-[collapsible=icon]:hidden">
              <Caption
                variant="eyebrow"
                className="tracking-wider text-muted-foreground"
              >
                {group.title}
              </Caption>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      className="h-9 group-data-[collapsible=icon]:justify-center"
                      tooltip={item.label}
                    >
                      <item.icon className="mr-1 size-5 shrink-0 group-data-[collapsible=icon]:mr-0" />
                      <Text
                        variant="body-sm"
                        color="inherit"
                        className="font-medium group-data-[collapsible=icon]:hidden"
                      >
                        {item.label}
                      </Text>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* Sidebar Footer: Profile and Help */}
      <SidebarFooter className="px-3 pb-4 group-data-[collapsible=icon]:p-2">
        <SidebarSeparator className="mb-2 bg-sidebar-border/50 group-data-[collapsible=icon]:hidden" />
        <SidebarMenu>
          {sidebarData.footer.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                tooltip={item.label}
                className={`h-10 group-data-[collapsible=icon]:justify-center ${item.isAccent ? "text-[#dd5b00] hover:text-[#dd5b00]" : ""}`}
              >
                <item.icon className="mr-1 size-5 shrink-0 group-data-[collapsible=icon]:mr-0" />
                <Text
                  variant="body-sm"
                  color="inherit"
                  className="font-medium group-data-[collapsible=icon]:hidden"
                >
                  {item.label}
                </Text>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>

        {/* Workspace Info moved to Footer */}
        <SidebarMenu className="mt-2 group-data-[collapsible=icon]:mt-0">
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip="H2T HRM"
              className="border border-sidebar-border/50 bg-background/50 group-data-[collapsible=icon]:justify-center hover:bg-sidebar-accent/50"
            >
              <div className="flex aspect-square size-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                <Image
                  src="/logos/h2t-logo.png"
                  alt="H2T Logo"
                  width={32}
                  height={32}
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-0.5 leading-none group-data-[collapsible=icon]:hidden">
                <span className="font-semibold text-sidebar-foreground">
                  H2T HRM
                </span>
                <span className="text-xs text-muted-foreground">
                  Admin Portal
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
