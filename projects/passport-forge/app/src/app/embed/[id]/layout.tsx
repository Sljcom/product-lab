export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  // Minimal layout — no navigation, footer, cookie banner, or DevTools
  // Fonts and global styles are inherited from the root layout
  return children;
}
