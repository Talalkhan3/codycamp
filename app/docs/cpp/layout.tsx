import { DocsCppLessonShell } from "@/components/cpp/docs-cpp-lesson-shell"
import type { ReactNode } from "react"

export default function CssLessonsLayout({
    children,
}: {
    children: ReactNode
}) {
    return <DocsCppLessonShell>{children}</DocsCppLessonShell>
}
