import { LetterTile } from './LetterTile'
import type { LetterTile as LetterTileType } from '@/types/game'

interface ForgeGridProps {
  tiles: LetterTileType[]
  selectedIds: string[]
  onTileClick: (id: string) => void
}

export function ForgeGrid({ tiles, selectedIds, onTileClick }: ForgeGridProps) {
  return (
    <div
      className="grid gap-2 w-full"
      style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
      role="group"
      aria-label="Letter tiles — click to select letters"
    >
      {tiles.map((tile, i) => {
        const state = tile.used
          ? 'used'
          : selectedIds.includes(tile.id)
          ? 'selected'
          : 'default'

        return (
          <LetterTile
            key={tile.id}
            id={tile.id}
            letter={tile.letter}
            state={state}
            position={i}
            onClick={onTileClick}
          />
        )
      })}
    </div>
  )
}
