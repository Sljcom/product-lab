import { clsx } from 'clsx'
import { Toolbar } from '@/components/Toolbar'
import { WritingEditor } from '@/features/editor/WritingEditor'
import { MetricsSidebar } from '@/features/sidebar/MetricsSidebar'
import { useSettingsStore } from '@/stores/useSettingsStore'

export function Layout() {
  const sidebarVisible = useSettingsStore((s) => s.sidebarVisible)

  return (
    <div className="flex h-screen flex-col bg-white dark:bg-slate-900">
      <Toolbar />
      <div className="flex flex-1 overflow-hidden">
        <WritingEditor />
        <div
          className={clsx(
            'border-l border-slate-200 bg-white transition-all duration-300 dark:border-slate-700 dark:bg-slate-800',
            sidebarVisible ? 'w-72 min-w-[288px] xl:w-80' : 'w-0 min-w-0 overflow-hidden',
          )}
        >
          {sidebarVisible && <MetricsSidebar />}
        </div>
      </div>
    </div>
  )
}
