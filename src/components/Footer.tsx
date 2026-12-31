import { Check, ExternalLink, FileDown, Gamepad2, Instagram, Share2 } from 'lucide-react';
import { useState } from 'react';
import {
  GAME_URL,
  GAMEJOLT_URL,
  INDIEDB_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  ITCH_URL,
  TIKTOK_URL,
  YOUTUBE_URL,
  type PageView,
} from '../data/darkoria';
function downloadWhitepaper() {
  void import('../utils/generateWhitepaperPdf').then((m) =>
    m.downloadOfficialWhitepaperPdf()
  );
}

interface FooterProps {
  onNavigate: (view: PageView, anchor?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.origin : GAME_URL;
  const shareText =
    'Conheça o universo oficial de DARKORIA, os cinco dragões ancestrais e baixe o Whitepaper em PDF.';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="no-print border-t border-[#e08a2e]/18 bg-[#07060a]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'home' })}
              className="font-display text-2xl font-semibold tracking-[0.22em] text-[#f6d9a8] cursor-pointer"
            >
              DARKORIA
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#a9a194]">
              Portal oficial do universo e Whitepaper. Uma jornada épica sobre os cinco dragões
              ancestrais, os heróis do continente e a guerra contra Azrak, o Devorador de Almas.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#857e73]">
              Este portal distingue claramente o cânone oficial da narrativa, a base jogável em{' '}
              <span className="text-[#e08a2e]">darkoria-rpg.vercel.app</span> e as expansões
              previstas para o futuro.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-[#f2b25c] uppercase">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#c4bcb0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'home' }, 'historia')}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  História Oficial
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'home' }, 'dragoes')}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Os Cinco Dragões
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'home' }, 'herois')}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Galeria de Heróis
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'map' })}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Mapa Interativo
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'timeline' })}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Cronologia Oficial
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'hub', tab: 'noticias' })}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Central de Notícias
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'hub', tab: 'comunidade' })}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Comunidade Oficial
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'hub', tab: 'versoes' })}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Atualizações e Versões
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ kind: 'whitepaper' })}
                  className="hover:text-[#f5efe4] cursor-pointer"
                >
                  Whitepaper Oficial
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold tracking-[0.16em] text-[#f2b25c] uppercase">
              Acesso e Compartilhamento
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={GAME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#e08a2e] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase transition-colors hover:bg-[#f2b25c]"
              >
                Jogar DARKORIA
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#e08a2e]/45 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#f6d9a8] uppercase transition-colors hover:bg-[#e08a2e]/10"
              >
                <Instagram className="h-4 w-4" />
                Instagram {INSTAGRAM_HANDLE}
              </a>

              <a
                href={ITCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#e08a2e]/45 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#f6d9a8] uppercase transition-colors hover:bg-[#e08a2e]/10"
              >
                <Gamepad2 className="h-4 w-4" />
                Jogar no itch.io
              </a>

              {[
                { label: 'TikTok @darkoria.rpg', href: TIKTOK_URL },
                { label: 'YouTube @darkoriarpg', href: YOUTUBE_URL },
                { label: 'Game Jolt', href: GAMEJOLT_URL },
                { label: 'IndieDB', href: INDIEDB_URL },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#e08a2e]/45 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#f6d9a8] uppercase transition-colors hover:bg-[#e08a2e]/10"
                >
                  {social.label}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}

              <button
                type="button"
                onClick={downloadWhitepaper}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#e08a2e]/45 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#f6d9a8] uppercase transition-colors hover:bg-[#e08a2e]/10 cursor-pointer"
              >
                <FileDown className="h-4 w-4" />
                Baixar Whitepaper (PDF)
              </button>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[#ece5d8]/15 px-3 py-1.5 text-[#c9c1b4] hover:border-[#e08a2e]/50 hover:text-[#f5efe4]"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  Compartilhar no X
                </a>
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[#ece5d8]/15 px-3 py-1.5 text-[#c9c1b4] hover:border-[#e08a2e]/50 hover:text-[#f5efe4]"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border border-[#ece5d8]/15 px-3 py-1.5 text-[#c9c1b4] hover:border-[#e08a2e]/50 hover:text-[#f5efe4] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#4d9b6f]" /> : null}
                  {copied ? 'Link copiado' : 'Copiar link'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#ece5d8]/8 pt-6 text-xs text-[#8d8579] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>© 2026 DARKORIA. Todos os direitos reservados.</p>
            <span aria-hidden="true" className="hidden text-[#504a42] sm:inline">
              ·
            </span>
            <a
              href="/privacidade"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ kind: 'privacy' });
              }}
              className="text-[#9e9689] transition-colors hover:text-[#f2b25c]"
            >
              Política de Privacidade
            </a>
            <span aria-hidden="true" className="text-[#504a42]">
              ·
            </span>
            <a
              href="/termos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ kind: 'terms' });
              }}
              className="text-[#9e9689] transition-colors hover:text-[#f2b25c]"
            >
              Termos de Uso
            </a>
            <span aria-hidden="true" className="text-[#504a42]">
              ·
            </span>
            <a
              href="/suporte"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ kind: 'support' });
              }}
              className="text-[#9e9689] transition-colors hover:text-[#f2b25c]"
            >
              Suporte
            </a>
            <span aria-hidden="true" className="text-[#504a42]">
              ·
            </span>
            <a
              href="/excluir-conta"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ kind: 'delete-account' });
              }}
              className="text-[#9e9689] transition-colors hover:text-[#f2b25c]"
            >
              Excluir Conta
            </a>
          </div>
          <p>
            Site oficial do jogo:{' '}
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#e08a2e] hover:underline"
            >
              darkoria-rpg.vercel.app
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
