"use client"

import { Label } from "@/components/ui/label"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarInput,
} from "@/components/ui/sidebar"
import { HugeiconsIcon } from "@hugeicons/react"
import { SearchIcon } from "@hugeicons/core-free-icons"

type SearchFormProps = React.ComponentProps<"form"> & {
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
}

export function SearchForm({
  value,
  onValueChange,
  placeholder = "Search the docs...",
  ...props
}: SearchFormProps) {
  return (
    <form {...props}>
      <SidebarGroup className="py-0">
        <SidebarGroupContent className="relative">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <SidebarInput
            id="search"
            value={value}
            onChange={(event) => onValueChange?.(event.target.value)}
            placeholder={placeholder}
            className="pl-8"
          />
          <HugeiconsIcon icon={SearchIcon} strokeWidth={2} className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
        </SidebarGroupContent>
      </SidebarGroup>
    </form>
  )
}
