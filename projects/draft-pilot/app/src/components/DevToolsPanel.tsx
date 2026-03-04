import { useState } from 'react'
import { Bug, X, Trash2 } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'

export function DevToolsPanel() {
  const [open, setOpen] = useState(false)
  const analysis = useEditorStore((s) => s.analysis)

  // Only show in development
  if (import.meta.env.PROD) return null

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 z-50 rounded-full bg-slate-900 p-2.5 text-white shadow-lg transition-transform hover:scale-105"
        aria-label="Toggle dev tools"
      >
        <Bug size={18} />
      </button>

      {/* Panel */}
      {open && (
        <div className="fixed bottom-16 right-4 z-50 w-72 rounded-lg border border-slate-200 bg-white p-4 shadow-xl">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Dev Tools</span>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600">
              <X size={14} />
            </button>
          </div>

          <div className="space-y-2">
            <div className="rounded bg-slate-50 p-2 text-xs">
              <p className="font-semibold text-slate-700">Analysis State</p>
              {analysis ? (
                <div className="mt-1 space-y-0.5 text-slate-500">
                  <p>Words: {analysis.wordStats.wordCount}</p>
                  <p>Sentences: {analysis.wordStats.sentenceCount}</p>
                  <p>Grade: {analysis.readability.fleschKincaidGrade}</p>
                  <p>Passive: {analysis.passiveVoice.percentage}%</p>
                  <p>Adverbs: {analysis.adverbs.count}</p>
                </div>
              ) : (
                <p className="mt-1 text-slate-400">No analysis yet</p>
              )}
            </div>

            <button
              onClick={() => {
                localStorage.clear()
                window.location.reload()
              }}
              className="flex w-full items-center gap-2 rounded bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100"
            >
              <Trash2 size={12} />
              Clear localStorage & Reload
            </button>

            <div className="rounded bg-slate-50 p-2 text-xs text-slate-500">
              <p>localStorage keys: {Object.keys(localStorage).length}</p>
              <p>Env: {import.meta.env.MODE}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
