import { useEffect, useRef } from 'react'
import { FileText, Copy, FileCode } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'

interface ExportMenuProps {
  onClose: () => void
}

export function ExportMenu({ onClose }: ExportMenuProps) {
  const documents = useEditorStore((s) => s.documents)
  const activeDocId = useEditorStore((s) => s.activeDocId)
  const ref = useRef<HTMLDivElement>(null)

  const activeDoc = documents.find((d) => d.id === activeDocId)
  const content = activeDoc?.content ?? ''
  const title = activeDoc?.title ?? 'document'

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose()
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [onClose])

  function downloadFile(text: string, filename: string, mime: string) {
    const blob = new Blob([text], { type: mime })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
    onClose()
  }

  async function copyToClipboard() {
    await navigator.clipboard.writeText(content)
    onClose()
  }

  const slug = title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

  return (
    <div
      ref={ref}
      className="absolute right-0 top-full z-50 mt-1 w-48 rounded-lg border border-slate-200 bg-white p-1.5 shadow-lg dark:border-slate-600 dark:bg-slate-800"
    >
      <button
        onClick={() => downloadFile(content, `${slug}.txt`, 'text/plain')}
        className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        <FileText size={14} />
        Plain Text (.txt)
      </button>
      <button
        onClick={() => downloadFile(content, `${slug}.md`, 'text/markdown')}
        className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        <FileCode size={14} />
        Markdown (.md)
      </button>
      <div className="my-1 h-px bg-slate-100 dark:bg-slate-700" />
      <button
        onClick={copyToClipboard}
        className="flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
      >
        <Copy size={14} />
        Copy to clipboard
      </button>
    </div>
  )
}
