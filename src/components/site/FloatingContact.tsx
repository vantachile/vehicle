import type { ContactSettings } from "@/content/types";

export function FloatingContact(_props: { contact: ContactSettings }) {
  return (
    <a href="https://t.me/vantachile" target="_blank" rel="noopener noreferrer"
      className="fixed right-5 bottom-5 z-40 rounded-full bg-brand-cyan px-6 py-3 font-semibold text-black shadow-lg">
      Telegram
    </a>
  );
}
