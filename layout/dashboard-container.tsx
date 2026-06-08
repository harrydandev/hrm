"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { useConfig } from "@/hooks/use-config"
import { useMounted } from "@/hooks/use-mounted"

const containerVariants = cva("w-full bg-white transition-all duration-300", {
  variants: {
    padding: {
      sm: "p-0",
      md: "p-2 md:p-4",
      lg: "p-4 md:p-8",
    },
    // Thêm các config khác ở đây trong tương lai
    // fontSize: { sm: "text-sm", md: "text-base", lg: "text-lg" },
    // radius: { none: "rounded-none", md: "rounded-md", full: "rounded-full" },
  },
  defaultVariants: {
    padding: "md",
  },
})

export interface DashboardContainerProps
  extends React.ComponentProps<"div">, VariantProps<typeof containerVariants> {}

export const DashboardContainer = React.forwardRef<
  HTMLDivElement,
  DashboardContainerProps
>(({ className, children, padding: propsPadding, ...props }, ref) => {
  // Ưu tiên props truyền vào, nếu không có thì lấy từ global config store
  const storePadding = useConfig((state) => state.padding)
  const mounted = useMounted()

  const activePadding = propsPadding ?? (mounted ? storePadding : "md")

  return (
    <div
      ref={ref}
      className={cn(containerVariants({ padding: activePadding }), className)}
      {...props}
    >
      {children}
    </div>
  )
})
DashboardContainer.displayName = "DashboardContainer"
