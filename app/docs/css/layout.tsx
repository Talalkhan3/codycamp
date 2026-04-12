import { DocsCssLessonShell } from "@/components/css/docs-css-lesson-shell"
import type { ReactNode } from "react"

export default function CssLessonsLayout({
    children,
}: {
    children: ReactNode
}) {
    return <DocsCssLessonShell>{children}</DocsCssLessonShell>
}
