import * as React from "react"
import { type LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/animate-ui/components/radix/sidebar"
import { Caption, Text } from "@/components/common/typography"

export interface NavGroupItem {
  label: string
  icon: LucideIcon | React.ElementType
}

export interface NavGroupProps extends React.ComponentProps<"div"> {
  title: string
  items: NavGroupItem[]
}

export function SidebarNavGroup({
  title,
  items,
  className,
  ...props
}: NavGroupProps) {
  return (
    <SidebarGroup className={cn("pt-2 pb-0", className)} {...props}>
      <SidebarGroupLabel className="px-2 pb-1 group-data-[collapsible=icon]:hidden">
        <Caption
          variant="eyebrow"
          className="tracking-wider text-muted-foreground"
        >
          {title}
        </Caption>
      </SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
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
  )
}
