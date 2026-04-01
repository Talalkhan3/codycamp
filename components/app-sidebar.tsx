"use client"

import * as React from "react"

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
import { url } from "inspector"

// This is sample data.
const data = {
    versions: ["1.0.1", "1.1.0-alpha", "2.0.0-beta1"],
    navMain: [
        {
            title: "Getting Started",
            url: "#",
            items: [
                {
                    title: "Introduction",
                    url: "/docs/html/introduction",
                },
                {
                    title: "Editor",
                    url: "/docs/html/editor"
                },
                {
                    title: "Elements",
                    url: "/docs/html/elements"
                },
                {
                    title: "Attributes",
                    url: "/docs/html/attributes"
                },
                {
                    title: "Headings",
                    url: "/docs/html/headings"
                },
                {
                    title: "Paragraphs",
                    url: "/docs/html/paragraphs"
                },
                {
                    title: "Styles",
                    url: "/docs/html/styles"
                },
                {
                    title: "Formatting",
                    url: "/docs/html/formatting"
                },
                {
                    title: "Quotations",
                    url: "/docs/html/quotations"
                },
                {
                    title: "Comments",
                    url: "/docs/html/comments"
                },
                {
                    title: "Colors",
                    url: "/docs/html/colors"
                },
                {
                    title: "CSS",
                    url: "/docs/html/css"
                },
                {
                    title: "Links",
                    url: "/docs/html/links"
                },
                {
                    title: "Images",
                    url: "/docs/html/images"
                },
                {
                    title: "Favicons",
                    url: "/docs/html/favicons"
                },
                {
                    title: "Page Titles",
                    url: "/docs/html/page-titles"
                },
                {
                    title: "Tables",
                    url: "/docs/html/tables"
                },
                {
                    title: "Lists",
                    url: "/docs/html/lists"
                },
                {
                    title: "Block and Inline Elements",
                    url: "/docs/html/block-and-inline-elements"
                },
                {
                    title: "Div",
                    url: "/docs/html/div"
                },
                {
                    title: "Classes",
                    url: "/docs/html/classes"
                },
                {
                    title: "IDs",
                    url: "/docs/html/ids"
                },
                {
                    title: "Buttons",
                    url: "/docs/html/buttons"
                },
                {
                    title: "Iframes",
                    url: "/docs/html/iframes"
                },
                {
                    title: "Javascript",
                    url: "/docs/html/javascript"
                },
                {
                    title: "File Paths",
                    url: "/docs/html/file-paths"
                },
                {
                    title: "Head",
                    url: "/docs/html/head"
                },
                {
                    title: "Layout",
                    url: "/docs/html/layout"
                },
                {
                    title: "Responsive",
                    url: "/docs/html/responsive"
                },
                {
                    title: "Computer Code",
                    url: "/docs/html/computer-code"
                },
                {
                    title: "Semantics",
                    url: "/docs/html/semantics"
                },
                {
                    title: "Style Guide",
                    url: "/docs/html/style-guide"
                },
                {
                    title: "Entities",
                    url: "/docs/html/entities"
                },
                {
                    title: "Symbols",
                    url: "/docs/html/symbols"
                },
                {
                    title: "Emojis",
                    url: "/docs/html/emoji"
                },
                {
                    title: "Charsets",
                    url: "/docs/html/charset"
                },
                {
                    title: "URL Examples",
                    url: "/docs/html/url-examples"
                },
                {
                    title: "HTML vs XHTML",
                    url: "/docs/html/html-vs-xhtml"
                }
            ],
        },
        {
            title: "Forms",
            url: "/docs/html/forms",
            items: [
                {
                    title: "Forms",
                    url: "/docs/html/forms",
                    isActive: false,
                },
                {
                    title: "Form Elements",
                    url: "/docs/html/form-elements",
                },
                {
                    title: "Form Attributes",
                    url: "/docs/html/form-attributes",
                },
                {
                    title: "Input Types",
                    url: "/docs/html/input-types",
                },
                {
                    title: "Input Attributes",
                    url: "/docs/html/input-attributes",
                },
                {
                    title: "Input Form Attributes",
                    url: "/docs/html/input-form-attributes",
                }
            ],
        }
    ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar {...props}>
            <SidebarHeader>
                <VersionSwitcher
                    versions={data.versions}
                    defaultVersion={data.versions[0]}
                />
                <SearchForm />
            </SidebarHeader>
            <SidebarContent className="gap-0">
                {/* We create a collapsible SidebarGroup for each parent. */}
                {data.navMain.map((item) => (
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
                                    <HugeiconsIcon icon={ArrowRight01Icon} strokeWidth={2} className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
                                </CollapsibleTrigger>
                            </SidebarGroupLabel>
                            <CollapsibleContent>
                                <SidebarGroupContent>
                                    <SidebarMenu>
                                        {item.items.map((item) => (
                                            <SidebarMenuItem key={item.title}>
                                                <SidebarMenuButton asChild isActive={item.isActive}>
                                                    <a href={item.url}>{item.title}</a>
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
