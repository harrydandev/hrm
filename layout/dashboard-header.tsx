"use client"

import * as React from "react"
import { Box, Expand, Moon, Palette, Shrink, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { useConfig, type PaddingSize } from "@/hooks/use-config"
import { useMounted } from "@/hooks/use-mounted"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Toggle } from "@/components/ui/toggle"
import { SidebarTrigger } from "@/components/animate-ui/components/radix/sidebar"

export function DashboardHeader() {
  const { setTheme, resolvedTheme } = useTheme()
  const mounted = useMounted()
  const padding = useConfig((state) => state.padding)
  const setPadding = useConfig((state) => state.setPadding)

  const isDark = resolvedTheme === "dark"

  return (
    <header className="sticky top-0 z-50 flex h-14 shrink-0 items-center gap-4 border-b border-sidebar-border/50 bg-background px-4">
      <SidebarTrigger />

      {/* Spacer to push content to the right */}
      <div className="flex-1" />

      {/* Right Side Actions */}
      <div className="flex items-center gap-2">
        {mounted && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="size-8"
                aria-label="Padding configuration"
              >
                <Palette className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              <DropdownMenuLabel>Padding Size</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <div className="flex items-center justify-between gap-1 p-1">
                {(["sm", "md", "lg"] as PaddingSize[]).map((size) => {
                  const Icon =
                    size === "sm" ? Shrink : size === "md" ? Box : Expand

                  return (
                    <Toggle
                      key={size}
                      size="sm"
                      pressed={padding === size}
                      onPressedChange={() => setPadding(size)}
                      className="flex-1 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground"
                      aria-label={`Set padding ${size}`}
                      title={`Padding ${size.toUpperCase()}`}
                    >
                      <Icon className="size-4" />
                    </Toggle>
                  )
                })}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {mounted && (
          <Toggle
            variant="outline"
            size="sm"
            className="size-8 p-0"
            pressed={isDark}
            onPressedChange={(pressed) => setTheme(pressed ? "dark" : "light")}
            aria-label="Toggle dark mode"
          >
            {isDark ? <Moon className="size-4" /> : <Sun className="size-4" />}
          </Toggle>
        )}
      </div>
    </header>
  )
}
