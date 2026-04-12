export type DocsHtmlNavItem = { title: string; url: string }

export type DocsHtmlNavSection = {
    title: string
    url: string
    items: DocsHtmlNavItem[]
}

export const docsHtmlVersions = [
    "1.0.1",
    "1.1.0-alpha",
    "2.0.0-beta1",
] as const

export const docsHtmlNavMain: DocsHtmlNavSection[] = [
    {
        title: "Getting Started",
        url: "#",
        items: [
            { title: "Editor", url: "/docs/html/editor" },
            { title: "Elements", url: "/docs/html/elements" },
            { title: "Attributes", url: "/docs/html/attributes" },
            { title: "Headings", url: "/docs/html/headings" },
            { title: "Paragraphs", url: "/docs/html/paragraphs" },
            { title: "Styles", url: "/docs/html/styles" },
            { title: "Formatting", url: "/docs/html/formatting" },
            { title: "Quotations", url: "/docs/html/quotations" },
            { title: "Comments", url: "/docs/html/comments" },
            { title: "Colors", url: "/docs/html/colors" },
            { title: "CSS", url: "/docs/html/css" },
            { title: "Links", url: "/docs/html/links" },
            { title: "Images", url: "/docs/html/images" },
            { title: "Favicons", url: "/docs/html/favicons" },
            { title: "Page Titles", url: "/docs/html/page-titles" },
            { title: "Tables", url: "/docs/html/tables" },
            { title: "Lists", url: "/docs/html/lists" },
            {
                title: "Block and Inline Elements",
                url: "/docs/html/block-and-inline-elements",
            },
            { title: "Div", url: "/docs/html/div" },
            { title: "Classes", url: "/docs/html/classes" },
            { title: "IDs", url: "/docs/html/ids" },
            { title: "Buttons", url: "/docs/html/buttons" },
            { title: "Iframes", url: "/docs/html/iframes" },
            { title: "Javascript", url: "/docs/html/javascript" },
            { title: "File Paths", url: "/docs/html/file-path" },
            { title: "Head", url: "/docs/html/head" },
            { title: "Layout", url: "/docs/html/layout" },
            { title: "Responsive", url: "/docs/html/responsive" },
            { title: "Computer Code", url: "/docs/html/computer-code" },
            { title: "Semantics", url: "/docs/html/semantics" },
            { title: "Style Guide", url: "/docs/html/style-guide" },
            { title: "Entities", url: "/docs/html/entities" },
            { title: "Symbols", url: "/docs/html/symbols" },
            { title: "Emojis", url: "/docs/html/emoji" },
            { title: "Charsets", url: "/docs/html/charset" },
            { title: "URL Examples", url: "/docs/html/url-examples" },
            { title: "HTML vs XHTML", url: "/docs/html/html-vs-xhtml" },
        ],
    },
    {
        title: "Forms",
        url: "/docs/html/forms",
        items: [
            { title: "Forms", url: "/docs/html/forms" },
            { title: "Form Elements", url: "/docs/html/form-elements" },
            { title: "Form Attributes", url: "/docs/html/form-attributes" },
            { title: "Input Types", url: "/docs/html/input-types" },
            { title: "Input Attributes", url: "/docs/html/input-attributes" },
            {
                title: "Input Form Attributes",
                url: "/docs/html/input-form-attributes",
            },
        ],
    },
]

export function normalizePath(path: string) {
    const t = path.replace(/\/$/, "")
    return t === "" ? "/" : t
}

export function pathMatchesCurrent(pathname: string, href: string) {
    return normalizePath(pathname) === normalizePath(href)
}

export function getHtmlLessonTitleForPathname(pathname: string): string {
    const n = normalizePath(pathname)
    for (const section of docsHtmlNavMain) {
        for (const item of section.items) {
            if (normalizePath(item.url) === n) return item.title
        }
    }
    const seg = n.split("/").pop() ?? ""
    if (!seg) return "HTML"
    return seg
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
}
