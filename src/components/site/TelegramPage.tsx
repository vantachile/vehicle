export function TelegramPage({ title }: { title: string }) {
  return (
    <section className="shell section-y flex flex-col items-start gap-6">
      <h1 className="font-display text-4xl text-ceramic sm:text-6xl">{title}</h1>
      <p className="max-w-md text-silver/70">Send a message with a photo of what needs doing.</p>
      <a href="https://t.me/vantachile" target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-cyan px-8 py-4 font-semibold text-black">Telegram</a>
    </section>
  );
}
