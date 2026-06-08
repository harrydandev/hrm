import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const typographyVariants = cva("m-0", {
  variants: {
    variant: {
      "display-1": "text-[64px] leading-[1.0] font-bold tracking-[-2.125px]",
      "display-2": "text-[54px] leading-[1.04] font-bold tracking-[-1.875px]",
      "heading-1": "text-[40px] leading-[1.1] font-bold tracking-[-1px]",
      "heading-2": "text-[26px] leading-[1.23] font-bold tracking-[-0.625px]",
      "heading-3": "text-[22px] leading-[1.27] font-bold tracking-[-0.25px]",
      title: "text-[20px] leading-[1.4] font-semibold tracking-[-0.125px]",
      "body-md": "text-[16px] leading-[1.5] font-normal tracking-normal",
      "body-sm": "text-[15px] leading-[1.33] font-normal tracking-normal",
      button: "text-[16px] leading-[1.5] font-medium tracking-normal",
      caption: "text-[14px] leading-[1.43] font-normal tracking-normal",
      eyebrow: "text-[12px] leading-[1.33] font-semibold tracking-[0.125px]",
    },
    color: {
      default: "text-foreground", // ink: #000000
      secondary: "text-secondary-foreground", // ink-secondary: #31302e
      muted: "text-muted-foreground", // ink-muted: #615d59
      faint: "text-muted-foreground/60", // ink-faint: #a39e98
      primary: "text-primary",
      inherit: "text-inherit",
    },
    align: {
      left: "text-left",
      center: "text-center",
      right: "text-right",
      justify: "text-justify",
    },
  },
  defaultVariants: {
    color: "default",
  },
})

// ==========================================
// HEADING COMPONENT
// ==========================================
export interface HeadingProps
  extends
    Omit<React.HTMLAttributes<HTMLHeadingElement>, "color" | "align">,
    VariantProps<typeof typographyVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
}

export const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  (
    {
      className,
      variant = "heading-1",
      color,
      align,
      as: Component = "h2",
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(typographyVariants({ variant, color, align, className }))}
        {...props}
      />
    )
  }
)
Heading.displayName = "Heading"

// ==========================================
// TEXT COMPONENT (Body, Title, etc.)
// ==========================================
export interface TextProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, "color" | "align">,
    VariantProps<typeof typographyVariants> {
  as?: React.ElementType
}

export const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    {
      className,
      variant = "body-md",
      color,
      align,
      as: Component = "p",
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(typographyVariants({ variant, color, align, className }))}
        {...props}
      />
    )
  }
)
Text.displayName = "Text"

// ==========================================
// CAPTION / EYEBROW COMPONENT
// ==========================================
export interface CaptionProps
  extends
    Omit<React.HTMLAttributes<HTMLElement>, "color" | "align">,
    Omit<VariantProps<typeof typographyVariants>, "variant"> {
  as?: React.ElementType
  variant?: "caption" | "eyebrow"
}

export const Caption = React.forwardRef<HTMLElement, CaptionProps>(
  (
    {
      className,
      variant = "caption",
      color = "muted",
      align,
      as: Component = "span",
      ...props
    },
    ref
  ) => {
    return (
      <Component
        ref={ref}
        className={cn(typographyVariants({ variant, color, align, className }))}
        {...props}
      />
    )
  }
)
Caption.displayName = "Caption"
