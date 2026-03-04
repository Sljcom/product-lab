import { Extension } from '@tiptap/react'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { Decoration, DecorationSet } from '@tiptap/pm/view'
import { parseSentences } from '@/lib/sentences'
import { detectPassiveVoice } from '@/lib/passive-voice'
import { detectAdverbs } from '@/lib/adverbs'
import type { SentenceDifficulty } from '@/types/analysis'

const highlightPluginKey = new PluginKey('sentenceHighlight')

type HighlightMode = 'sentences' | 'passive' | 'adverbs' | 'none'

const DIFFICULTY_CLASS: Record<SentenceDifficulty, string> = {
  'easy': 'sentence-easy',
  'moderate': 'sentence-moderate',
  'hard': 'sentence-hard',
  'very-hard': 'sentence-very-hard',
}

function buildDecorations(doc: { textContent: string; nodeSize: number }, mode: HighlightMode): DecorationSet {
  if (mode === 'none') return DecorationSet.empty

  const text = doc.textContent
  if (!text.trim()) return DecorationSet.empty

  const decorations: Decoration[] = []

  if (mode === 'sentences') {
    const sentences = parseSentences(text)
    for (const s of sentences) {
      // +1 because ProseMirror positions are 1-indexed for doc content
      const from = s.start + 1
      const to = s.end + 1
      if (from < to && to <= doc.nodeSize - 1) {
        decorations.push(
          Decoration.inline(from, to, { class: DIFFICULTY_CLASS[s.difficulty] })
        )
      }
    }
  } else if (mode === 'passive') {
    const sentences = parseSentences(text)
    detectPassiveVoice(sentences)
    for (const s of sentences) {
      if (s.isPassive) {
        const from = s.start + 1
        const to = s.end + 1
        if (from < to && to <= doc.nodeSize - 1) {
          decorations.push(
            Decoration.inline(from, to, { class: 'passive-voice' })
          )
        }
      }
    }
  } else if (mode === 'adverbs') {
    const adverbResult = detectAdverbs(text)
    for (const { positions } of adverbResult.words) {
      for (const pos of positions) {
        // Find the word boundary
        const wordEnd = text.indexOf(' ', pos)
        const end = wordEnd === -1 ? text.length : wordEnd
        const from = pos + 1
        const to = end + 1
        if (from < to && to <= doc.nodeSize - 1) {
          decorations.push(
            Decoration.inline(from, to, { class: 'adverb-highlight' })
          )
        }
      }
    }
  }

  return DecorationSet.create(doc as never, decorations)
}

export const SentenceHighlightExtension = Extension.create({
  name: 'sentenceHighlight',

  addOptions() {
    return {
      mode: 'sentences' as HighlightMode,
    }
  },

  addProseMirrorPlugins() {
    const extension = this

    return [
      new Plugin({
        key: highlightPluginKey,
        state: {
          init(_, { doc }) {
            return buildDecorations(doc, extension.options.mode)
          },
          apply(tr, oldDecorations) {
            if (tr.docChanged || tr.getMeta(highlightPluginKey)) {
              return buildDecorations(tr.doc, extension.options.mode)
            }
            return oldDecorations
          },
        },
        props: {
          decorations(state) {
            return this.getState(state)
          },
        },
      }),
    ]
  },
})
