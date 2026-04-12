"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { SearchForm } from "@/components/search-form"
import { VersionSwitcher } from "@/components/version-switcher"
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import {
    cppPathMatchesCurrent,
    docsCppNavMain,
    docsCppVersions,
} from "@/lib/docs-cpp-nav"

const data = {
    versions: [...docsCppVersions],
    navMain: docsCppNavMain,
}

export function AppCssSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    const pathname = usePathname()
    const [query, setQuery] = React.useState("")
    const normalizedQuery = query.trim().toLowerCase()
    const filteredNav = React.useMemo(() => {
        if (!normalizedQuery) return data.navMain
        return data.navMain
            .map((section) => {
                const filteredItems = section.items.filter((subItem) =>
                    subItem.title.toLowerCase().includes(normalizedQuery)
                )
                if (filteredItems.length > 0) {
                    return { ...section, items: filteredItems }
                }
                if (section.title.toLowerCase().includes(normalizedQuery)) {
                    return section
                }
                return null
            })
            .filter((section): section is (typeof data.navMain)[number] => section !== null)
    }, [normalizedQuery])

    return (
        <Sidebar {...props}>
            <SidebarHeader>
                <VersionSwitcher
                    versions={data.versions}
                    defaultVersion={data.versions[0]}
                />
                <SearchForm value={query} onValueChange={setQuery} />
            </SidebarHeader>
            <SidebarContent className="gap-0 pb-44">
                {filteredNav.map((item) => (
                    <Collapsible
                        key={item.title}
                        title={item.title}
                        defaultOpen
                        className="group/collapsible"
                    >
                        <SidebarGroup>
                            <SidebarGroupLabel
                                asChild
                                className="group/label text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                            >
                                <CollapsibleTrigger>
                                    {item.title}{" "}
                                    <HugeiconsIcon
                                        icon={ArrowRight01Icon}
                                        strokeWidth={2}
                                        className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90"
                                    />
                                </CollapsibleTrigger>
                            </SidebarGroupLabel>
                            <CollapsibleContent>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {item.items.map((subItem) => (
                                            <SidebarMenuItem key={subItem.title}>
                                                <SidebarMenuButton
                                                    asChild
                                                    isActive={cppPathMatchesCurrent(
                                                        pathname,
                                                        subItem.url
                                                    )}
                                                >
                                                    <Link href={subItem.url}>
                                                        {subItem.title}
                                                    </Link>
                                                </SidebarMenuButton>
                                            </SidebarMenuItem>
                                        ))}
                                    </SidebarMenu>
                                </SidebarGroupContent>
                            </CollapsibleContent>
                        </SidebarGroup>
                    </Collapsible>
                ))}
            </SidebarContent>
            <SidebarRail />
        </Sidebar>
    )
}
