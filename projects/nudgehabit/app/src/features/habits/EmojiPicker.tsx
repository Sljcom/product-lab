const EMOJI_OPTIONS = [
  "\u{1F4A7}", "\u{1F3C3}", "\u{1F4D6}", "\u{1F9D8}", "\u{1F634}",
  "\u{1F4AA}", "\u{1F955}", "\u{1F3B5}", "\u{270D}\u{FE0F}", "\u{1F4BB}",
  "\u{1F3A8}", "\u{1F9F9}", "\u{1F6B6}", "\u{1F4B0}", "\u{1F4F5}",
  "\u{1F37D}\u{FE0F}", "\u{2615}", "\u{1F333}", "\u{1F31E}", "\u{2764}\u{FE0F}",
  "\u{1F60A}", "\u{1F3AF}", "\u{1F4DD}", "\u{1F4F8}", "\u{2705}",
];

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
}

function EmojiPicker({ onSelect }: EmojiPickerProps) {
  return (
    <div className="mt-2 p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 grid grid-cols-5 gap-2">
      {EMOJI_OPTIONS.map((emoji) => (
        <button
          key={emoji}
          type="button"
          onClick={() => onSelect(emoji)}
          className="text-2xl p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          {emoji}
        </button>
      ))}
    </div>
  );
}

export default EmojiPicker;
