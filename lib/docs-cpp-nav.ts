export type DocsCppNavItem = { title: string; url: string }

export type DocsCppNavSection = {
    title: string
    url: string
    items: DocsCppNavItem[]
}

export const docsCppVersions = [
    "1.0.1",
    "1.1.0-alpha",
    "2.0.0-beta1",
] as const

export const docsCppNavMain: DocsCppNavSection[] = [
    {
        title: "Introduction",
        url: "/docs/cpp/introduction",
        items: [
            { title: "Get Started", url: "/docs/cpp/get-started" },
            { title: "Syntax", url: "/docs/cpp/syntax" },
            { title: "Output", url: "/docs/cpp/output" },
            { title: "Comments", url: "/docs/cpp/comments" },
            { title: "Variables", url: "/docs/cpp/variables" },
            { title: "User Input", url: "/docs/cpp/user-input" },
            { title: "Data Types", url: "/docs/cpp/data-types" },
            { title: "Operators", url: "/docs/cpp/operators" },
            { title: "Strings", url: "/docs/cpp/strings" },
            { title: "Math", url: "/docs/cpp/math" },
            { title: "Booleans", url: "/docs/cpp/booleans" },
            { title: "If Else", url: "/docs/cpp/if-else" },
            { title: "Switch", url: "/docs/cpp/switch" },
            { title: "While Loop", url: "/docs/cpp/while-loop" },
            { title: "For Loop", url: "/docs/cpp/for-loop" },
            { title: "Break & Continue", url: "/docs/cpp/break-continue" },
            { title: "Arrays", url: "/docs/cpp/arrays" },
            { title: "Structures", url: "/docs/cpp/structures" },
            { title: "Enums", url: "/docs/cpp/enums" },
            { title: "References", url: "/docs/cpp/references" },
            { title: "Pointers", url: "/docs/cpp/pointers" },
            { title: "Memory Management", url: "/docs/cpp/memory-management" },
        ],
    },
    {
        title: "Functions",
        url: "/docs/cpp/functions",
        items: [
            { title: "Function Parameters", url: "/docs/cpp/function-parameters" },
            { title: "Function Overloading", url: "/docs/cpp/function-overloading" },
            { title: "Scope Resolution Operator", url: "/docs/cpp/scope" },
            { title: "Recursion", url: "/docs/cpp/recursion" },
            { title: "Lambda Functions", url: "/docs/cpp/lambda" },
        ],
    },
    {
        title: "Classes",
        url: "/docs/cpp/classes",
        items: [
            { title: "Object Oriented Programming", url: "/docs/cpp/OOP" },
            { title: "classes & Objects", url: "/docs/cpp/classes-objects" },
            { title: "Class Methods", url: "/docs/cpp/class-methods" },
            { title: "Constructors", url: "/docs/cpp/constructors" },
            { title: "Access Specifiers", url: "/docs/cpp/access-specifiers" },
            { title: "Encapsulation", url: "/docs/cpp/encapsulation" },
            { title: "Polymorphism", url: "/docs/cpp/polymorphism" },
            { title: "Inheritance", url: "/docs/cpp/inheritance" },
            { title: "Friend Functions", url: "/docs/cpp/friend-functions" },
            { title: "Templates", url: "/docs/cpp/templates" },
            { title: "File Handling", url: "/docs/cpp/files" },
            { title: "Date", url: "/docs/cpp/date" },
        ],
    },
    {
        title: "Errors",
        url: "/docs/cpp/errors",
        items: [
            { title: "Debugging", url: "/docs/cpp/debugging" },
            { title: "Exceptions", url: "/docs/cpp/exceptions" },
            { title: "Input Validation", url: "/docs/cpp/input-validation" }
        ],
    },
    {
        title: "Data Structures",
        url: "/docs/cpp/data-structures-stl",
        items: [
            { title: "Vectors", url: "/docs/cpp/vectors" },
            { title: "Lists", url: "/docs/cpp/lists" },
            { title: "Stacks", url: "/docs/cpp/stacks" },
            { title: "Queues", url: "/docs/cpp/queues" },
            { title: "Deques", url: "/docs/cpp/deques" },
            { title: "Sets", url: "/docs/cpp/sets" },
            { title: "Maps", url: "/docs/cpp/maps" },
            { title: "Iterators", url: "/docs/cpp/iterators" },
            { title: "Algorithms", url: "/docs/cpp/algorithms" },
        ],
    },
    {
        title: "Libraries",
        url: "#",
        items: [
            { title: "References", url: "/docs/cpp/lib-references" },
            { title: "Keywords", url: "/docs/cpp/keywords" },
            { title: "<iostream>", url: "/docs/cpp/iostream" },
            { title: "<fstream>", url: "/docs/cpp/fstream" },
            { title: "<string>", url: "/docs/cpp/lib-string" },
            { title: "<cmath>", url: "/docs/cpp/cmath" },
            { title: "<cstring>", url: "/docs/cpp/cstring" },
            { title: "<ctime>", url: "/docs/cpp/ctime" },
            { title: "<vector>", url: "/docs/cpp/lib-vector" },
            { title: "<algorithm>", url: "/docs/cpp/lib-algorithm" },
        ],
    },
]

export function normalizeCppPath(path: string) {
    const t = path.replace(/\/$/, "")
    return t === "" ? "/" : t
}

export function cppPathMatchesCurrent(pathname: string, href: string) {
    return normalizeCppPath(pathname) === normalizeCppPath(href)
}

export function getCppLessonTitleForPathname(pathname: string): string {
    const n = normalizeCppPath(pathname)
    for (const section of docsCppNavMain) {
        for (const item of section.items) {
            if (normalizeCppPath(item.url) === n) return item.title
        }
    }
    const seg = n.split("/").pop() ?? ""
    if (!seg) return "C++"
    return seg
        .split("-")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
}
