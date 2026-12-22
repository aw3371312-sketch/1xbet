interface HeaderProps {
  name: string;
  onOpenEditor: () => void;
}

export function Header({ name, onOpenEditor }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F7F7F5]/90 backdrop-blur-md border-b border-[#E4E4E0]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#111110] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
        >
          {name}
        </a>

        {/* Zone 2: 4 clean single-line text navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5C58]"
        >
          <a
            href="#work"
            className="hover:text-[#111110] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            أعمالي
          </a>
          <a
            href="#services"
            className="hover:text-[#111110] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            خدماتي
          </a>
          <a
            href="#about"
            className="hover:text-[#111110] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            عني
          </a>
          <a
            href="#contact"
            className="hover:text-[#111110] underline-offset-8 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            تواصل
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <button
          type="button"
          onClick={onOpenEditor}
          className="px-4 py-2 min-h-[40px] text-sm font-medium text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--accent)]"
        >
          تخصيص موقعي
        </button>
      </div>
    </header>
  );
}
