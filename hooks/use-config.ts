import { create } from "zustand"
import { persist } from "zustand/middleware"

export type PaddingSize = "sm" | "md" | "lg"

interface ConfigState {
  padding: PaddingSize
  setPadding: (padding: PaddingSize) => void
}

export const useConfig = create<ConfigState>()(
  persist(
    (set) => ({
      padding: "md",
      setPadding: (padding) => set({ padding }),
    }),
    {
      name: "ui-config",
    }
  )
)
