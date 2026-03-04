import { useState, useCallback } from 'react';
import Papa from 'papaparse';
import { Upload, FileJson, Check, AlertCircle } from 'lucide-react';
import { AppShell } from '@/components/layout/AppShell';
import { PromptModal } from '@/features/library/PromptModal';
import { SearchModal } from '@/features/search/SearchModal';
import { Button } from '@/components/ui/Button';
import { useCreatePrompt } from '@/hooks/usePrompts';
import { useToast } from '@/components/ui/Toast';
import type { AiModel } from '@/types/prompt.types';

interface ImportRow {
  title: string;
  body: string;
  description?: string;
  ai_model?: string;
  tags?: string;
  selected: boolean;
}

export function ImportPage() {
  const [rows, setRows] = useState<ImportRow[]>([]);
  const [importing, setImporting] = useState(false);
  const createPrompt = useCreatePrompt();
  const { show: showToast } = useToast();

  const parseFile = useCallback((file: File) => {
    if (file.name.endsWith('.json')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target?.result as string) as unknown;
          const arr = Array.isArray(data) ? data : [data];
          setRows(
            (arr as Record<string, unknown>[]).map((item) => ({
              title: String(item.title ?? item.name ?? ''),
              body: String(item.body ?? item.content ?? item.prompt ?? ''),
              description: item.description ? String(item.description) : undefined,
              ai_model: item.ai_model ? String(item.ai_model) : undefined,
              tags: item.tags
                ? Array.isArray(item.tags)
                  ? (item.tags as string[]).join(', ')
                  : String(item.tags)
                : undefined,
              selected: true,
            })),
          );
        } catch {
          showToast('Invalid JSON file', 'error');
        }
      };
      reader.readAsText(file);
    } else if (file.name.endsWith('.csv')) {
      Papa.parse<Record<string, string>>(file, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          setRows(
            results.data.map((row) => ({
              title: row.title ?? row.Title ?? row.name ?? '',
              body: row.body ?? row.Body ?? row.content ?? row.prompt ?? '',
              description: row.description ?? undefined,
              ai_model: row.ai_model ?? row.model ?? undefined,
              tags: row.tags ?? undefined,
              selected: true,
            })),
          );
        },
        error: () => showToast('Failed to parse CSV', 'error'),
      });
    } else {
      showToast('Please upload a .json or .csv file', 'error');
    }
  }, [showToast]);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) parseFile(file);
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) parseFile(file);
  }

  function toggleRow(idx: number) {
    setRows((prev) => prev.map((r, i) => i === idx ? { ...r, selected: !r.selected } : r));
  }

  async function importSelected() {
    const selected = rows.filter((r) => r.selected && r.title && r.body);
    if (selected.length === 0) {
      showToast('No rows selected', 'error');
      return;
    }

    setImporting(true);
    let success = 0;
    let fail = 0;

    for (const row of selected) {
      try {
        await createPrompt.mutateAsync({
          title: row.title,
          body: row.body,
          description: row.description,
          ai_model: (row.ai_model as AiModel) || undefined,
          tag_names: row.tags ? row.tags.split(',').map((t) => t.trim()).filter(Boolean) : [],
        });
        success++;
      } catch {
        fail++;
      }
    }

    setImporting(false);
    showToast(`Imported ${success} prompts${fail > 0 ? `, ${fail} failed` : ''}`);
    if (success > 0) setRows([]);
  }

  return (
    <>
      <AppShell>
        <div className="max-w-3xl mx-auto p-6">
          <h1 className="font-heading text-2xl font-bold text-pb-heading mb-2">Import Prompts</h1>
          <p className="text-pb-muted text-sm mb-8">
            Upload a CSV or JSON file to bulk-import prompts. Columns: <code className="text-pb-body">title</code>, <code className="text-pb-body">body</code>, <code className="text-pb-body">ai_model</code>, <code className="text-pb-body">tags</code> (comma-separated).
          </p>

          {/* Drop zone */}
          {rows.length === 0 && (
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              className="rounded-xl border-2 border-dashed border-pb-border hover:border-pb-violet/50 transition-colors flex flex-col items-center justify-center py-16 gap-4 cursor-pointer"
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <div className="flex items-center gap-3">
                <Upload size={24} className="text-pb-muted" />
                <FileJson size={24} className="text-pb-violet" />
              </div>
              <div className="text-center">
                <p className="font-medium text-pb-body">Drop your CSV or JSON file here</p>
                <p className="text-sm text-pb-muted mt-1">or click to browse</p>
              </div>
              <input id="file-input" type="file" accept=".csv,.json" className="hidden" onChange={handleFileInput} />
            </div>
          )}

          {/* Preview table */}
          {rows.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-pb-body">
                  {rows.filter((r) => r.selected).length} of {rows.length} rows selected
                </p>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setRows([])}>Reset</Button>
                  <Button size="sm" onClick={importSelected} disabled={importing}>
                    {importing ? 'Importing...' : `Import ${rows.filter((r) => r.selected).length} prompts`}
                  </Button>
                </div>
              </div>

              <div className="rounded-xl border border-pb-border overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-pb-border bg-pb-surface">
                      <th className="w-8 p-3 text-left"><span className="sr-only">Select</span></th>
                      <th className="p-3 text-left text-xs font-medium text-pb-muted">Title</th>
                      <th className="p-3 text-left text-xs font-medium text-pb-muted">Body preview</th>
                      <th className="p-3 text-left text-xs font-medium text-pb-muted">Model</th>
                      <th className="p-3 text-left text-xs font-medium text-pb-muted">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-pb-border">
                    {rows.map((row, idx) => (
                      <tr
                        key={idx}
                        className={`transition-colors ${row.selected ? 'bg-pb-bg' : 'bg-pb-bg/50 opacity-50'}`}
                      >
                        <td className="p-3">
                          <input
                            type="checkbox"
                            checked={row.selected}
                            onChange={() => toggleRow(idx)}
                            className="accent-pb-violet"
                          />
                        </td>
                        <td className="p-3 text-pb-heading max-w-[180px] truncate">{row.title || <span className="text-pb-error">Missing</span>}</td>
                        <td className="p-3 text-pb-muted max-w-[200px] truncate font-mono text-xs">{row.body || <span className="text-pb-error">Missing</span>}</td>
                        <td className="p-3 text-pb-muted">{row.ai_model ?? '—'}</td>
                        <td className="p-3">
                          {row.title && row.body ? (
                            <Check size={14} className="text-pb-success" />
                          ) : (
                            <AlertCircle size={14} className="text-pb-error" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </AppShell>
      <PromptModal />
      <SearchModal />
    </>
  );
}
