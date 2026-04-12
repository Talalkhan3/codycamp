import { DocsHtmlLessonShell } from "@/components/html/docs-html-lesson-shell"

export default function HtmlLessonsLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return <DocsHtmlLessonShell>
        <div className="px-32 py-6">{children}</div>
        </DocsHtmlLessonShell>
}
