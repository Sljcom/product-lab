import { useState } from 'react'
import { Download, FileJson, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/Button'
import { useUIStore } from '@/stores/useUIStore'
import { supabase } from '@/lib/supabase'
import { APP_NAME } from '@/lib/constants'

interface ExportResult {
  circle: unknown
  members: unknown[]
  medications: unknown[]
  medication_logs: unknown[]
  notes: unknown[]
  appointments: unknown[]
  tasks: unknown[]
  exported_at: string
}

export function ExportDataPanel({ onBack }: { onBack: () => void }) {
  const { activeCircleId } = useUIStore()
  const [exporting, setExporting] = useState(false)
  const [exported, setExported] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleExport() {
    if (!activeCircleId) return
    setExporting(true)
    setError(null)

    try {
      const [circleRes, membersRes, medsRes, logsRes, notesRes, apptRes, tasksRes] =
        await Promise.all([
          supabase.from('circles').select('*').eq('id', activeCircleId).single(),
          supabase.from('circle_members').select('*, profile:profiles(*)').eq('circle_id', activeCircleId),
          supabase.from('medications').select('*').eq('circle_id', activeCircleId),
          supabase.from('medication_logs').select('*').eq('circle_id', activeCircleId),
          supabase.from('notes').select('*').eq('circle_id', activeCircleId),
          supabase.from('appointments').select('*').eq('circle_id', activeCircleId),
          supabase.from('tasks').select('*').eq('circle_id', activeCircleId),
        ])

      const exportData: ExportResult = {
        circle: circleRes.data,
        members: membersRes.data ?? [],
        medications: medsRes.data ?? [],
        medication_logs: logsRes.data ?? [],
        notes: notesRes.data ?? [],
        appointments: apptRes.data ?? [],
        tasks: tasksRes.data ?? [],
        exported_at: new Date().toISOString(),
      }

      const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `${APP_NAME.toLowerCase()}-export-${new Date().toISOString().slice(0, 10)}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)

      setExported(true)
      setTimeout(() => setExported(false), 3000)
    } catch {
      setError('Failed to export data. Please try again.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-4">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Settings
      </button>

      <div className="flex items-center gap-3">
        <div className="rounded-lg bg-teal-50 p-2.5">
          <Download size={20} className="text-teal-600" />
        </div>
        <div>
          <h2 className="font-heading text-xl font-bold text-stone-900">Export Data</h2>
          <p className="text-sm text-stone-500">Download all your care circle data</p>
        </div>
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-stone-100 p-2">
            <FileJson size={20} className="text-stone-500" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-stone-800">Full Circle Export (JSON)</h3>
            <p className="mt-1 text-sm text-stone-500">
              Downloads everything in this care circle: members, medications and logs,
              notes, appointments, and tasks. The file is in JSON format and can be
              opened in any text editor.
            </p>
          </div>
        </div>

        <div className="rounded-lg bg-stone-50 border border-stone-100 p-3">
          <p className="text-xs text-stone-500">
            <strong className="text-stone-600">What&apos;s included:</strong> Circle info, member profiles,
            all medications with dose history, care notes, calendar appointments, and tasks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button onClick={handleExport} loading={exporting} disabled={exported}>
            {exported ? (
              <>
                <CheckCircle2 size={16} />
                Downloaded
              </>
            ) : (
              <>
                <Download size={16} />
                Export as JSON
              </>
            )}
          </Button>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
      </div>

      <p className="text-xs text-stone-400 text-center">
        Your data is yours. Export it anytime, no questions asked.
      </p>
    </div>
  )
}
