export default function Footer() {
  return (
    <footer className="border-t border-sage/40 bg-ink px-6 py-10 sm:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs uppercase tracking-widest2 text-parchment/40 sm:flex-row">
        <span className="font-display text-sm italic tracking-normal text-parchment/70">
          Hamzu
        </span>
        <p>&copy; {new Date().getFullYear()} Hamzu Fragrance House</p>
        <div className="flex gap-6">
          <a href="#" className="transition hover:text-brass-soft">
            Instagram
          </a>
          <a href="#" className="transition hover:text-brass-soft">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
