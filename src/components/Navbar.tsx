import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { GAME_URL, type PageView } from '../data/darkoria';

interface NavbarProps {
  currentView: PageView;
  onNavigate: (view: PageView, anchor?: string) => void;
}

export function Navbar({ currentView, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLink = (view: PageView, anchor?: string) => {
    setMobileOpen(false);
    onNavigate(view, anchor);
  };

  const navItems: { label: string; view: PageView; anchor?: string; active: boolean }[] = [
    { label: 'História', view: { kind: 'home' }, anchor: 'historia', active: false },
    {
      label: 'Dragões',
      view: { kind: 'home' },
      anchor: 'dragoes',
      active: currentView.kind === 'dragon',
    },
    {
      label: 'Heróis',
      view: { kind: 'home' },
      anchor: 'herois',
      active: currentView.kind === 'hero',
    },
    { label: 'Sistemas', view: { kind: 'home' }, anchor: 'sistemas', active: false },
    { label: 'Novidades', view: { kind: 'home' }, anchor: 'novidades', active: false },
    { label: 'Baixar', view: { kind: 'home' }, anchor: 'baixar', active: false },
    {
      label: 'Mapa',
      view: { kind: 'map' },
      active: currentView.kind === 'map',
    },
    {
      label: 'Whitepaper',
      view: { kind: 'whitepaper' },
      active: currentView.kind === 'whitepaper',
    },
  ];

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#c9a255]/15 bg-[#060508]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element display wordmark */}
        <button
          type="button"
          onClick={() => handleLink({ kind: 'home' })}
          className="font-display text-lg font-semibold tracking-[0.22em] text-[#f3e4be] transition-colors hover:text-[#e2c583] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a255]"
        >
          DARKORIA
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLink(item.view, item.anchor)}
              className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a255] ${
                item.active
                  ? 'text-[#e2c583]'
                  : 'text-[#d4cdc0]/85 hover:text-[#f5efe4]'
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-0.5 h-px bg-[#c9a255] transition-transform duration-200 origin-left ${
                  item.active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={GAME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center rounded-sm border border-[#c9a255]/70 bg-[#c9a255] px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase transition-colors duration-200 hover:bg-[#e2c583] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2c583]"
          >
            Jogar Agora
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#ebe6dc]/15 text-[#ebe6dc] md:hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c9a255]"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div className="border-t border-[#c9a255]/15 bg-[#09080d] px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu móvel">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLink(item.view, item.anchor)}
                className={`flex min-h-[44px] items-center border-b border-[#ebe6dc]/8 px-2 text-left text-base font-medium transition-colors cursor-pointer ${
                  item.active ? 'text-[#e2c583]' : 'text-[#e5dfd3]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex min-h-[44px] items-center justify-center rounded-sm bg-[#c9a255] px-5 py-3 text-sm font-semibold tracking-[0.14em] text-[#09080c] uppercase"
            >
              Jogar Agora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
