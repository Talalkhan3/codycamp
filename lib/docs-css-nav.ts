export type DocsCssNavItem = { title: string; url: string }

export type DocsCssNavSection = {
    title: string
    url: string
    items: DocsCssNavItem[]
}

export const docsCssVersions = [
    "1.0.1",
    "1.1.0-alpha",
    "2.0.0-beta1",
] as const

export const docsCssNavMain: DocsCssNavSection[] = [
    {
        title: "Introduction",
        url: "#",
        items: [
            { title: "Combinators", url: "/docs/css/Combinators" },
            { title: "Accessibility", url: "/docs/css/accessibility" },
            { title: "Align", url: "/docs/css/align" },
            { title: "Attribute Selectors", url: "/docs/css/attribute-selectors" },
            { title: "Backgrounds", url: "/docs/css/backgrounds" },
            { title: "Borders", url: "/docs/css/borders" },
            { title: "Box Model", url: "/docs/css/box-model" },
            { title: "Colors", url: "/docs/css/colors" },
            { title: "Comments", url: "/docs/css/comments" },
            { title: "Counters", url: "/docs/css/counters" },
            { title: "Display", url: "/docs/css/display" },
            { title: "Dropdowns", url: "/docs/css/dropdowns" },
            { title: "Errors", url: "/docs/css/errors" },
            { title: "Float", url: "/docs/css/float" },
            { title: "Fonts", url: "/docs/css/fonts" },
            { title: "Forms", url: "/docs/css/forms" },
            { title: "Height Weight", url: "/docs/css/height-weight" },
            { title: "How To", url: "/docs/css/how-to" },
            { title: "Icons", url: "/docs/css/icons" },
            { title: "Image Gallery", url: "/docs/css/image-gallery" },
            { title: "Image Sprites", url: "/docs/css/image-sprites" },
            { title: "Important", url: "/docs/css/important-!" },
            { title: "Inheritance", url: "/docs/css/inheritance" },
            { title: "Inline Block", url: "/docs/css/inline-block" },
            { title: "Links", url: "/docs/css/links" },
            { title: "Lists", url: "/docs/css/lists" },
            { title: "Margins", url: "/docs/css/margins" },
            { title: "Math Functions", url: "/docs/css/math-functions" },
            { title: "Max Width", url: "/docs/css/max-width" },
            { title: "Navigation Bars", url: "/docs/css/navigation-bars" },
            { title: "Opacity", url: "/docs/css/opacity" },
            { title: "Optimization", url: "/docs/css/optimization" },
            { title: "Outline", url: "/docs/css/outline" },
            { title: "Overflow", url: "/docs/css/overflow" },
            { title: "Padding", url: "/docs/css/padding" },
            { title: "Position Offsets", url: "/docs/css/position-offsets" },
            { title: "Postition", url: "/docs/css/postition" },
            { title: "Pseudo Classes", url: "/docs/css/pseudo-classes" },
            { title: "Pseudo Elements", url: "/docs/css/pseudo-elements" },
            { title: "Selectors", url: "/docs/css/selectors" },
            { title: "Specificity", url: "/docs/css/specificity" },
            { title: "Syntax", url: "/docs/css/syntax" },
            { title: "Tables", url: "/docs/css/tables" },
            { title: "Text", url: "/docs/css/text" },
            { title: "Units", url: "/docs/css/units" },
            { title: "Website Layout", url: "/docs/css/website-layout" },
            { title: "Z Index", url: "/docs/css/z-index" },
        ],
    },
    {
        title: "Advanced",
        url: "#",
        items: [
            { title: "2d Transforms", url: "/docs/css/2d-transforms" },
            { title: "3d Transforms", url: "/docs/css/3d-transforms" },
            { title: "Advanced Backgrounds", url: "/docs/css/advanced-backgrounds" },
            { title: "Advanced Colors", url: "/docs/css/advanced-colors" },
            { title: "Animations", url: "/docs/css/animations" },
            { title: "Border Images", url: "/docs/css/border-images" },
            { title: "Box Sizing", url: "/docs/css/box-sizing" },
            { title: "Buttons", url: "/docs/css/buttons" },
            { title: "Custom Fonts", url: "/docs/css/custom-fonts" },
            { title: "Gradients", url: "/docs/css/gradients" },
            { title: "Image Centering", url: "/docs/css/image-centering" },
            { title: "Image Filters", url: "/docs/css/image-filters" },
            { title: "Image Model", url: "/docs/css/image-model" },
            { title: "Image Shapes", url: "/docs/css/image-shapes" },
            { title: "Image Styling", url: "/docs/css/image-styling" },
            { title: "Masking", url: "/docs/css/masking" },
            { title: "Media Queries", url: "/docs/css/media-queries" },
            { title: "Multiple Columns", url: "/docs/css/multiple-columns" },
            { title: "Object Fit", url: "/docs/css/object-fit" },
            { title: "Object Position", url: "/docs/css/object-position" },
            { title: "Pagination", url: "/docs/css/pagination" },
            { title: "Rounded Corners", url: "/docs/css/rounded-corners" },
            { title: "Shadows", url: "/docs/css/shadows" },
            { title: "Text Effects", url: "/docs/css/text-effects" },
            { title: "Tooltips", url: "/docs/css/tooltips" },
            { title: "Transitions", url: "/docs/css/transitions" },
            { title: "User Interface", url: "/docs/css/user-interface" },
            { title: "Variables", url: "/docs/css/variables" },
        ],
    },
    {
        title: "Flexbox",
        url: "#",
        items: [
            { title: "Flex Container", url: "/docs/css/flex-container" },
            { title: "Flex Items", url: "/docs/css/flex-items" },
            { title: "Flex Responsive", url: "/docs/css/flex-responsive" },
            { title: "Flexbox", url: "/docs/css/flexbox" },
        ],
    },
    {
        title: "Grid",
        url: "#",
        items: [
            { title: "Grid", url: "/docs/css/grid" },
            { title: "Grid Container", url: "/docs/css/grid-container" },
            { title: "Grid Items", url: "/docs/css/grid-items" },
            { title: "Grod Column Layout", url: "/docs/css/grod-column-layout" },
        ],
    },
    {
        title: "Responsive",
        url: "#",
        items: [
            { title: "Responsive", url: "/docs/css/responsive" },
            { title: "Responsive Frameworks", url: "/docs/css/responsive-frameworks" },
            { title: "Responsive Gridview", url: "/docs/css/responsive-gridview" },
            { title: "Responsive Images", url: "/docs/css/responsive-images" },
            { title: "Responsive Media Queries", url: "/docs/css/responsive-media-queries" },
            { title: "Responsive Templates", url: "/docs/css/responsive-templates" },
            { title: "Responsive Videos", url: "/docs/css/responsive-videos" },
            { title: "Responsive Viewport", url: "/docs/css/responsive-viewport" },
        ],
    },
]

export function normalizeCssPath(path: string) {
    const t = path.replace(/\/$/, "")
    return t === "" ? "/" : t
}

export function cssPathMatchesCurrent(pathname: string, href: string) {
    return normalizeCssPath(pathname) === normalizeCssPath(href)
}

export function getCssLessonTitleForPathname(pathname: string): string {
    const n = normalizeCssPath(pathname)
    for (const section of docsCssNavMain) {
        for (const item of section.items) {
            if (normalizeCssPath(item.url) === n) return item.title
        }
    }
    const seg = n.split("/").pop() ?? ""
    if (!seg) return "CSS"
    return seg
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
}
