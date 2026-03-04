import { create } from 'zustand'
import type { WritingDocument } from '@/types/document'
import type { AnalysisResult } from '@/types/analysis'
import {
  loadDocuments, saveDocuments, loadActiveDocId, saveActiveDocId,
  createDocument, updateDocument, deleteDocument,
} from '@/lib/storage'

interface EditorState {
  documents: WritingDocument[]
  activeDocId: string | null
  analysis: AnalysisResult | null
  highlightMode: 'sentences' | 'passive' | 'adverbs' | 'none'

  // Actions
  init: () => void
  setActiveDoc: (id: string) => void
  createDoc: (title?: string) => string
  updateContent: (content: string) => void
  updateTitle: (title: string) => void
  deleteDoc: (id: string) => void
  setAnalysis: (analysis: AnalysisResult) => void
  setHighlightMode: (mode: EditorState['highlightMode']) => void
}

export const useEditorStore = create<EditorState>((set, get) => ({
  documents: [],
  activeDocId: null,
  analysis: null,
  highlightMode: 'sentences',

  init: () => {
    let docs = loadDocuments()
    let activeId = loadActiveDocId()

    if (docs.length === 0) {
      const newDoc = createDocument('My First Draft')
      docs = [newDoc]
      activeId = newDoc.id
      saveDocuments(docs)
      saveActiveDocId(activeId)
    } else if (!activeId || !docs.find((d) => d.id === activeId)) {
      activeId = docs[0].id
      saveActiveDocId(activeId)
    }

    set({ documents: docs, activeDocId: activeId })
  },

  setActiveDoc: (id) => {
    saveActiveDocId(id)
    set({ activeDocId: id })
  },

  createDoc: (title) => {
    const doc = createDocument(title)
    const docs = [...get().documents, doc]
    saveDocuments(docs)
    saveActiveDocId(doc.id)
    set({ documents: docs, activeDocId: doc.id })
    return doc.id
  },

  updateContent: (content) => {
    const { documents, activeDocId } = get()
    if (!activeDocId) return
    const updated = updateDocument(documents, activeDocId, { content })
    saveDocuments(updated)
    set({ documents: updated })
  },

  updateTitle: (title) => {
    const { documents, activeDocId } = get()
    if (!activeDocId) return
    const updated = updateDocument(documents, activeDocId, { title })
    saveDocuments(updated)
    set({ documents: updated })
  },

  deleteDoc: (id) => {
    const { documents, activeDocId } = get()
    const updated = deleteDocument(documents, id)
    saveDocuments(updated)

    if (activeDocId === id) {
      const newActive = updated.length > 0 ? updated[0].id : null
      if (newActive) saveActiveDocId(newActive)
      set({ documents: updated, activeDocId: newActive })
    } else {
      set({ documents: updated })
    }
  },

  setAnalysis: (analysis) => set({ analysis }),

  setHighlightMode: (mode) => set({ highlightMode: mode }),
}))
