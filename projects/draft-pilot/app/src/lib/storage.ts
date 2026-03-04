import type { WritingDocument } from '@/types/document'

const STORAGE_KEY = 'draftpilot-documents'
const ACTIVE_DOC_KEY = 'draftpilot-active-doc'

function generateId(): string {
  return `doc-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function loadDocuments(): WritingDocument[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as WritingDocument[]
  } catch {
    return []
  }
}

export function saveDocuments(docs: WritingDocument[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs))
}

export function loadActiveDocId(): string | null {
  return localStorage.getItem(ACTIVE_DOC_KEY)
}

export function saveActiveDocId(id: string): void {
  localStorage.setItem(ACTIVE_DOC_KEY, id)
}

export function createDocument(title?: string): WritingDocument {
  const now = new Date().toISOString()
  return {
    id: generateId(),
    title: title ?? 'Untitled',
    content: '',
    createdAt: now,
    updatedAt: now,
  }
}

export function updateDocument(docs: WritingDocument[], id: string, updates: Partial<Pick<WritingDocument, 'title' | 'content'>>): WritingDocument[] {
  return docs.map((doc) =>
    doc.id === id
      ? { ...doc, ...updates, updatedAt: new Date().toISOString() }
      : doc,
  )
}

export function deleteDocument(docs: WritingDocument[], id: string): WritingDocument[] {
  return docs.filter((doc) => doc.id !== id)
}
