import { useEffect, useCallback } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { SentenceHighlightExtension } from './SentenceHighlight'
import { useEditorStore } from '@/stores/useEditorStore'
import { useAnalysis } from '@/hooks/useAnalysis'
import { QuillPen } from '@/illustrations/QuillPen'

export function WritingEditor() {
  const documents = useEditorStore((s) => s.documents)
  const activeDocId = useEditorStore((s) => s.activeDocId)
  const updateContent = useEditorStore((s) => s.updateContent)
  const highlightMode = useEditorStore((s) => s.highlightMode)

  const activeDoc = documents.find((d) => d.id === activeDocId)
  const content = activeDoc?.content ?? ''

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Placeholder.configure({
        placeholder: 'Start writing or paste your text...',
      }),
      SentenceHighlightExtension.configure({
        mode: highlightMode,
      }),
    ],
    content: content || '',
    editorProps: {
      attributes: {
        class: 'tiptap prose-editor focus:outline-none min-h-[60vh] px-2',
      },
    },
    onUpdate: ({ editor: e }) => {
      updateContent(e.getText())
    },
  })

  // Update highlight mode when it changes
  useEffect(() => {
    if (editor) {
      editor.extensionManager.extensions
        .filter((ext) => ext.name === 'sentenceHighlight')
        .forEach((ext) => {
          ext.options.mode = highlightMode
        })
      // Trigger re-decoration by dispatching a transaction with metadata
      const { tr } = editor.state
      editor.view.dispatch(tr.setMeta('sentenceHighlight', true))
    }
  }, [highlightMode, editor])

  // Sync editor content when active document changes
  const syncContent = useCallback(() => {
    if (editor && activeDoc) {
      const currentText = editor.getText()
      if (currentText !== activeDoc.content) {
        editor.commands.setContent(activeDoc.content || '')
      }
    }
  }, [editor, activeDoc])

  useEffect(() => {
    syncContent()
  }, [activeDocId]) // eslint-disable-line react-hooks/exhaustive-deps

  // Run analysis on the plain text content
  useAnalysis(content)

  if (!editor) return null

  const isEmpty = !content.trim()

  return (
    <div className="relative flex-1 overflow-y-auto bg-white dark:bg-slate-900">
      {isEmpty && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center opacity-40">
          <QuillPen className="mb-4 w-32" />
          <p className="font-editor text-lg text-slate-400 dark:text-slate-500">
            Start writing or paste your text
          </p>
        </div>
      )}
      <EditorContent
        editor={editor}
        className="relative z-10 mx-auto max-w-3xl px-6 py-8 sm:px-12 md:px-16"
      />
    </div>
  )
}
