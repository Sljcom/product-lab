import { useState, useRef, useEffect } from 'react'
import { FileText, Download, PanelRight, PanelRightClose, Plus, Trash2, Check } from 'lucide-react'
import { clsx } from 'clsx'
import { Logo } from '@/components/Logo'
import { ThemeToggle } from '@/components/ThemeToggle'
import { ExportMenu } from '@/features/export/ExportMenu'
import { useEditorStore } from '@/stores/useEditorStore'
import { useSettingsStore } from '@/stores/useSettingsStore'

export function Toolbar() {
  const documents = useEditorStore((s) => s.documents)
  const activeDocId = useEditorStore((s) => s.activeDocId)
  const updateTitle = useEditorStore((s) => s.updateTitle)
  const createDoc = useEditorStore((s) => s.createDoc)
  const setActiveDoc = useEditorStore((s) => s.setActiveDoc)
  const deleteDoc = useEditorStore((s) => s.deleteDoc)
  const sidebarVisible = useSettingsStore((s) => s.sidebarVisible)
  const toggleSidebar = useSettingsStore((s) => s.toggleSidebar)

  const activeDoc = documents.find((d) => d.id === activeDocId)

  const [editingTitle, setEditingTitle] = useState(false)
  const [titleValue, setTitleValue] = useState('')
  const [showExport, setShowExport] = useState(false)
  const [showDocs, setShowDocs] = useState(false)
  const titleRef = useRef<HTMLInputElement>(null)
  const docsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (editingTitle && titleRef.current) {
      titleRef.current.focus()
      titleRef.current.select()
    }
  }, [editingTitle])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (docsRef.current && !docsRef.current.contains(e.target as Node)) {
        setShowDocs(false)
      }
    }
    if (showDocs) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showDocs])

  function handleTitleSubmit() {
    if (titleValue.trim()) {
      updateTitle(titleValue.trim())
    }
    setEditingTitle(false)
  }

  return (
    <header className="flex h-12 items-center gap-2 border-b border-slate-200 bg-white px-4 dark:border-slate-700 dark:bg-slate-800">
      <Logo className="h-6" />

      <div className="mx-3 h-5 w-px bg-slate-200 dark:bg-slate-600" />

      {/* Document selector */}
      <div className="relative" ref={docsRef}>
        <button
          onClick={() => setShowDocs(!showDocs)}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <FileText size={14} />
          {editingTitle ? (
            <input
              ref={titleRef}
              value={titleValue}
              onChange={(e) => setTitleValue(e.target.value)}
              onBlur={handleTitleSubmit}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleTitleSubmit()
                if (e.key === 'Escape') setEditingTitle(false)
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-40 rounded bg-ink-50 px-1.5 py-0.5 text-sm font-medium text-charcoal outline-none dark:bg-slate-600 dark:text-white"
            />
          ) : (
            <span
              className="max-w-[200px] truncate font-medium"
              onDoubleClick={() => {
                setTitleValue(activeDoc?.title ?? '')
                setEditingTitle(true)
              }}
            >
              {activeDoc?.title ?? 'Untitled'}
            </span>
          )}
        </button>

        {showDocs && (
          <div className="absolute left-0 top-full z-50 mt-1 w-64 rounded-lg border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-600 dark:bg-slate-800">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Documents</span>
              <button
                onClick={() => { createDoc(); setShowDocs(false) }}
                className="rounded p-1 text-ink-600 hover:bg-ink-50 dark:hover:bg-slate-700"
                aria-label="New document"
              >
                <Plus size={14} />
              </button>
            </div>
            <div className="max-h-48 space-y-0.5 overflow-y-auto">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className={clsx(
                    'flex items-center gap-2 rounded-md px-2 py-1.5 text-sm cursor-pointer transition-colors',
                    doc.id === activeDocId
                      ? 'bg-ink-50 text-ink-800 dark:bg-slate-700 dark:text-white'
                      : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-700',
                  )}
                  onClick={() => { setActiveDoc(doc.id); setShowDocs(false) }}
                >
                  {doc.id === activeDocId && <Check size={12} className="shrink-0 text-ink-600" />}
                  <span className="flex-1 truncate">{doc.title}</span>
                  {documents.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteDoc(doc.id)
                      }}
                      className="shrink-0 rounded p-0.5 text-slate-400 hover:bg-red-50 hover:text-red-500 dark:hover:bg-red-900/30"
                      aria-label={`Delete ${doc.title}`}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1" />

      {/* Export */}
      <div className="relative">
        <button
          onClick={() => setShowExport(!showExport)}
          className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
          aria-label="Export document"
        >
          <Download size={18} />
        </button>
        {showExport && <ExportMenu onClose={() => setShowExport(false)} />}
      </div>

      <ThemeToggle />

      {/* Sidebar toggle */}
      <button
        onClick={toggleSidebar}
        className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-700"
        aria-label={sidebarVisible ? 'Hide sidebar' : 'Show sidebar'}
      >
        {sidebarVisible ? <PanelRightClose size={18} /> : <PanelRight size={18} />}
      </button>
    </header>
  )
}
