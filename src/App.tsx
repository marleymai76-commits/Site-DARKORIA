import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Backpack,
  BookOpen,
  CalendarDays,
  Check,
  Download,
  ExternalLink,
  FileDown,
  Map as MapIcon,
  Maximize2,
  Monitor,
  Play,
  Share2,
  ShoppingBag,
  Skull,
  Smartphone,
  Sparkles,
  Swords,
  Trophy,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useState } from 'react';
import {
  ANCIENT_WAR_ART,
  AZRAK_BOSS_ART,
  BESTIARY,
  DRAGONS,
  EVOLUTION_STAGES,
  GALLERY_ITEMS,
  GAME_SYSTEMS,
  GAME_URL,
  GAMEJOLT_URL,
  HEROES,
  IGDB_URL,
  INDIEDB_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  ITCH_URL,
  TIKTOK_URL,
  BETA_POSTER_ART,
  HERO_KEY_ART,
  PATCH_NOTES,
  STORY_CHAPTERS,
  type DragonId,
  type GalleryItem,
  type HeroId,
  type PageView,
} from './data/darkoria';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SafeImage } from './components/SafeImage';
import { TrailerReel } from './components/TrailerReel';
import { WorldMapSection } from './components/WorldMapSection';

// Performance mobile: páginas secundárias fora do JS inicial — só a
// home (hero, mapa, trailer, rodapé) entra no primeiro download.
// O gerador de PDF (jsPDF) também é sob demanda, no clique.
const DeleteAccountPage = lazy(() =>
  import('./components/DeleteAccountPage').then((m) => ({
    default: m.DeleteAccountPage,
  }))
);
const DragonDetailPage = lazy(() =>
  import('./components/DragonDetailPage').then((m) => ({
    default: m.DragonDetailPage,
  }))
);
const HeroDetailPage = lazy(() =>
  import('./components/HeroDetailPage').then((m) => ({
    default: m.HeroDetailPage,
  }))
);
const LaunchHubPage = lazy(() =>
  import('./components/LaunchHubPage').then((m) => ({
    default: m.LaunchHubPage,
  }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./components/PrivacyPolicyPage').then((m) => ({
    default: m.PrivacyPolicyPage,
  }))
);
const TermsPage = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.TermsPage }))
);
const SupportPage = lazy(() =>
  import('./components/LegalPages').then((m) => ({ default: m.SupportPage }))
);
const TimelinePage = lazy(() =>
  import('./components/TimelinePage').then((m) => ({
    default: m.TimelinePage,
  }))
);
const WhitepaperPage = lazy(() =>
  import('./components/WhitepaperPage').then((m) => ({
    default: m.WhitepaperPage,
  }))
);

function downloadWhitepaper() {
  void import('./utils/generateWhitepaperPdf').then((m) =>
    m.downloadOfficialWhitepaperPdf()
  );
}

const SYSTEM_ICONS: Record<string, LucideIcon> = {
  campanha: MapIcon,
  multiplayer: Users,
  guildas: Sparkles,
  raids: Swords,
  pvp: Trophy,
  inventario: Backpack,
  loja: ShoppingBag,
  temporada: CalendarDays,
};

function resolveInitialView(): PageView {
  if (typeof window === 'undefined') return { kind: 'home' };
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/privacidade') return { kind: 'privacy' };
  if (path === '/termos') return { kind: 'terms' };
  if (path === '/suporte') return { kind: 'support' };
  if (path === '/excluir-conta') return { kind: 'delete-account' };
  return { kind: 'home' };
}


// Beta termina na virada de 31/12 para 01/01/2027 (America/Sao_Paulo).
// Depois disso os textos de beta somem sozinhos (condicional por data,
// código preservado: para voltar, basta mudar esta data).
const BETA_END_MS = Date.parse('2027-01-01T00:00:00-03:00');

function BetaCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const diff = BETA_END_MS - now;
  if (diff <= 0) return null;
  const totalSec = Math.floor(diff / 1000);
  const d = Math.floor(totalSec / 86400);
  const h = Math.floor((totalSec % 86400) / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const sec = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    <span
      data-beta-countdown="beta-contagem-virada-2027"
      className="inline-flex items-center gap-1.5 rounded-full border border-[#e08a2e]/45 bg-black/45 px-2.5 py-1 text-[11px] font-medium tracking-[0.14em] text-[#f6d9a8] uppercase"
    >
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#f2b25c]" />
      Beta · termina em {d > 0 ? `${d}d ` : ''}{pad(h)}h {pad(m)}m {pad(sec)}s
    </span>
  );
}

function EclipseRachado({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="21" fill="none" stroke="#e08a2e" strokeWidth="2.5" />
      <circle cx="38" cy="29" r="19" fill="#05070d" />
      <path d="M32 8 L28 24 L36 31 L27 43 L33 57" fill="none" stroke="#8b5cf6" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="17" cy="20" r="1.8" fill="#f2b25c" />
      <circle cx="48" cy="47" r="1.4" fill="#e08a2e" />
    </svg>
  );
}

type BestiaryFilter =
  | 'Todos'
  | 'Chefe Supremo'
  | 'Guardião Corrompido'
  | 'Criatura Ancestral';

export default function App() {
  const [view, setView] = useState<PageView>(resolveInitialView);
  const [activeChapter, setActiveChapter] = useState(0);
  const [bestiaryFilter, setBestiaryFilter] = useState<BestiaryFilter>('Todos');
  const [galleryCategory, setGalleryCategory] = useState<'Todas' | GalleryItem['category']>(
    'Todas',
  );
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [gameLinkCopied, setGameLinkCopied] = useState(false);
  const [mostrarTodasNovidades, setMostrarTodasNovidades] = useState(false);
  const [isBeta, setIsBeta] = useState(() => Date.now() < BETA_END_MS);
  useEffect(() => {
    const id = window.setInterval(
      () => setIsBeta(Date.now() < BETA_END_MS),
      1000,
    );
    return () => window.clearInterval(id);
  }, []);

  const shareGameLink = async () => {
    const shareData = {
      title: 'DARKORIA',
      text: 'Jogue DARKORIA no celular e instale como aplicativo:',
      url: GAME_URL,
    };
    try {
      if (typeof navigator !== 'undefined' && 'share' in navigator) {
        await navigator.share(shareData);
        return;
      }
      throw new Error('share-unavailable');
    } catch {
      try {
        await navigator.clipboard.writeText(GAME_URL);
        setGameLinkCopied(true);
        window.setTimeout(() => setGameLinkCopied(false), 2500);
      } catch {
        window.open(GAME_URL, '_blank', 'noopener,noreferrer');
      }
    }
  };

  const navigate = (nextView: PageView, anchor?: string) => {
    setView(nextView);

    if (typeof window !== 'undefined') {
      const targetPath =
        nextView.kind === 'privacy'
          ? '/privacidade'
          : nextView.kind === 'terms'
            ? '/termos'
            : nextView.kind === 'support'
              ? '/suporte'
              : nextView.kind === 'delete-account'
            ? '/excluir-conta'
            : '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState(null, '', targetPath);
      }
    }

    if (anchor) {
      window.setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onPopState = () => {
      setView(resolveInitialView());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxImage) {
        setLightboxImage(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const filteredBestiary =
    bestiaryFilter === 'Todos'
      ? BESTIARY
      : BESTIARY.filter((item) => item.classification === bestiaryFilter);

  const filteredGallery =
    galleryCategory === 'Todas'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryCategory);

  const openDragon = (id: DragonId) => navigate({ kind: 'dragon', id });
  const openHero = (id: HeroId) => navigate({ kind: 'hero', id });

  return (
    <div className="min-h-screen bg-[#05070d] text-[#ece5d8]">
      <Navbar currentView={view} onNavigate={navigate} />

      <main>
        <Suspense fallback={<div className="min-h-[50vh]" aria-hidden="true" />}>
        {view.kind === 'dragon' && (
          <DragonDetailPage
            dragon={DRAGONS.find((d) => d.id === view.id) || DRAGONS[0]}
            onBack={() => navigate({ kind: 'home' }, 'dragoes')}
            onSelectDragon={openDragon}
            onOpenMap={() => navigate({ kind: 'map' })}
          />
        )}

        {view.kind === 'hero' && (
          <HeroDetailPage
            hero={HEROES.find((h) => h.id === view.id) || HEROES[0]}
            onBack={() => navigate({ kind: 'home' }, 'herois')}
            onSelectHero={openHero}
          />
        )}

        {view.kind === 'map' && (
          <WorldMapSection standalone onOpenDragon={openDragon} />
        )}

        {view.kind === 'timeline' && (
          <TimelinePage onBack={() => navigate({ kind: 'home' })} onNavigate={navigate} />
        )}

        {view.kind === 'hub' && (
          <LaunchHubPage
            initialTab={view.tab}
            onBack={() => navigate({ kind: 'home' })}
          />
        )}

        {view.kind === 'whitepaper' && (
          <WhitepaperPage onBack={() => navigate({ kind: 'home' })} />
        )}

        {view.kind === 'privacy' && <PrivacyPolicyPage onNavigate={navigate} />}

        {view.kind === 'terms' && <TermsPage onNavigate={navigate} />}

        {view.kind === 'support' && <SupportPage onNavigate={navigate} />}

        {view.kind === 'delete-account' && <DeleteAccountPage onNavigate={navigate} />}
        </Suspense>

        {view.kind === 'home' && (
          <>
            {/* 1. CINEMATIC HERO — Clean unobstructed artwork above dark title block */}
            <section className="relative flex flex-col overflow-hidden border-b border-[#e08a2e]/18 bg-[#05070d] sm:min-h-[100svh] sm:justify-end lg:min-h-0 lg:justify-center">
              {/* Celular: arte em faixa no topo, rosto do dragão livre; texto abaixo. */}
              <div aria-hidden="true" className="relative h-[46svh] shrink-0 opacity-95 sm:absolute sm:inset-0 sm:h-auto sm:opacity-90">
                <SafeImage
                  src={HERO_KEY_ART}
                  alt=""
                  fallbackTitle="DARKORIA"
                  loading="eager"
                  className="h-full w-full object-cover object-[88%_15%] animate-ken-burns sm:object-[65%_center] lg:object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-[#05070d] sm:hidden" />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-gradient-to-b from-[#05070d]/25 via-[#05070d]/45 to-[#05070d] sm:block"
              />
              <div aria-hidden="true" className="hero-nevoa" />
              <div aria-hidden="true" className="hero-brasas" />

              <div className="absolute right-3 bottom-3 z-10 sm:right-6 sm:bottom-5">
                <BetaCountdown />
              </div>

              <div className="relative mx-auto w-full max-w-7xl px-4 pt-5 pb-20 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="max-w-3xl"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <EclipseRachado className="h-11 w-11 shrink-0" />
                    <p className="flex flex-wrap items-center gap-2.5 text-xs font-medium tracking-[0.26em] text-[#f2b25c] uppercase [text-shadow:0_2px_12px_rgba(0,0,0,0.9)]">
                      <span>Jogue grátis no celular, sem baixar</span>
                    </p>
                  </div>
                  <h1 className="mt-4 font-display text-5xl font-bold tracking-[0.16em] text-[#ffd98a] [text-shadow:0_2px_18px_rgba(240,161,60,0.55)] sm:text-7xl lg:text-[5.25rem]">
                    DARKORIA
                  </h1>
                  <p className="mt-2 font-display text-base font-semibold tracking-[0.26em] text-[#f2b25c] uppercase sm:text-xl lg:text-2xl">
                    A Lenda dos Cinco Dragões
                  </p>
                  <p className="mt-6 max-w-2xl font-display text-[1.55rem] font-bold leading-tight tracking-[0.04em] text-[#f5efe4] uppercase [text-shadow:0_2px_18px_rgba(0,0,0,0.85)] sm:text-5xl">
                    Ache o ovo. Crie seu dragão. Voe montado — e enfrente Azrak.
                  </p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#e0d9cc] sm:text-lg">
                    Há 10 mil anos, 5 dragões se sacrificaram para selar Azrak, o
                    Devorador de Almas, e esconderam 5 ovos nas 5 regiões de DARKORIA.
                    Na Temporada 1 você acha o ovo, choca e cria seu dragão; na
                    Temporada 2 ele cresce, você voa montado nele — e juntos enfrentam
                    o poderoso Azrak.
                    <strong className="text-[#f6d9a8]">
                      {' '}
                      {isBeta
                        ? 'Na virada do ano, Temporada 1 e 2 liberadas.'
                        : 'Temporada 1 e 2 liberadas para jogar.'}
                    </strong>{' '}
                    Temporada 3 em construção: Um Novo Mundo vem aí.
                  </p>

                  <div className="mt-9 grid max-w-xl gap-3">
                    <a
                      href={GAME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[60px] items-center justify-center gap-3 rounded-sm bg-[#e08a2e] px-7 py-4 text-sm font-bold tracking-[0.16em] text-[#09080c] uppercase transition-colors hover:bg-[#f2b25c]"
                    >
                      <Play className="h-5 w-5" />
                      Jogar agora grátis
                    </a>
                    <a
                      href={GAME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[60px] items-center justify-center gap-3 rounded-sm border border-[#f2b25c]/55 bg-[#0b101c]/90 px-7 py-4 text-sm font-bold tracking-[0.16em] text-[#f6d9a8] uppercase transition-colors hover:border-[#f2b25c] hover:bg-[#e08a2e]/15"
                    >
                      <Smartphone className="h-5 w-5" />
                      Android — instalar
                    </a>
                  </div>

                  <nav aria-label="Redes sociais oficiais do DARKORIA" className="mt-6 max-w-xl">
                    <p className="text-xs font-semibold tracking-[0.2em] text-[#f2b25c] uppercase">
                      Siga o DARKORIA
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {[
                        { label: 'Instagram @darkoria.rpg', href: INSTAGRAM_URL },
                        { label: 'TikTok @darkoria.rpg', href: TIKTOK_URL },
                        { label: 'itch.io', href: ITCH_URL },
                        { label: 'Game Jolt', href: GAMEJOLT_URL },
                        { label: 'IndieDB', href: INDIEDB_URL },
                      ].map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#f2b25c]/50 bg-[#0b101c]/90 px-4 py-2 text-xs font-bold tracking-[0.08em] text-[#f6d9a8] transition-colors hover:border-[#f2b25c] hover:bg-[#e08a2e]/20"
                        >
                          {social.label}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  </nav>
                </motion.div>

              </div>
            </section>

            {/* 1A. DEPOIS DO HERO — TRAILER REAL, PC E WHITEPAPER */}
            <section className="border-b border-[#e08a2e]/18 bg-[#070a12] py-14 sm:py-16">
              <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                    Também no seu caminho
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
                    Trailer, PC e Whitepaper
                  </h2>
                  <div className="mt-7 grid gap-3">
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[56px] items-center justify-center gap-3 rounded-sm border border-[#ece5d8]/25 bg-[#0b101c]/70 px-7 py-4 text-sm font-bold tracking-[0.16em] text-[#e0d9cc] uppercase transition-colors hover:border-[#e08a2e]/60 hover:text-[#f6d9a8]"
                    >
                      <Monitor className="h-5 w-5" />
                      PC — lista de espera
                    </a>
                    <p className="text-sm leading-relaxed text-[#ada598]">
                      Android grátis, sem baixar da loja: abra o jogo e toque em instalar.{' '}
                      {isBeta
                        ? 'A versão PC chega depois da fase beta'
                        : 'A versão PC chega depois'}{' '}
                      — entre na lista de espera pelo Instagram {INSTAGRAM_HANDLE} e seja
                      avisado no lançamento.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate({ kind: 'whitepaper' })}
                      className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-sm border border-[#f2b25c]/45 bg-[#0b101c]/70 px-7 py-3 text-sm font-bold tracking-[0.16em] text-[#f2b25c] uppercase transition-colors hover:border-[#f2b25c] hover:text-[#f6d9a8] cursor-pointer"
                    >
                      <BookOpen className="h-5 w-5" />
                      Ler Whitepaper
                    </button>
                  </div>
                </div>

                <figure className="w-full">
                  <TrailerReel />
                  <figcaption className="mt-3 text-center text-sm text-[#ada598]">
                    Trailer com movimento real e narração — toque em “Ouvir narração” para
                    escutar.
                  </figcaption>
                </figure>
              </div>
            </section>

            {/* 9B. SISTEMAS DO JOGO */}
            <section id="sistemas" className="border-t border-[#e08a2e]/12 bg-[#070a12] py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                    Jogue Darkoria · Sistemas
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                    O Que Você Faz no Jogo
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
                    Além da crônica, Darkoria é um RPG de ação 3D jogável no navegador, com
                    sistemas completos de progressão, cooperação e competição.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {GAME_SYSTEMS.map((system) => {
                    const Icon = SYSTEM_ICONS[system.id] ?? Sparkles;
                    return (
                      <article
                        key={system.id}
                        className="rounded-sm border border-[#e08a2e]/18 bg-[#0a0e18] p-6"
                      >
                        <Icon className="h-6 w-6 text-[#e08a2e]" aria-hidden="true" />
                        <h3 className="mt-4 font-display text-lg font-semibold text-[#f5efe4]">
                          {system.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#bcb4a6]">
                          {system.description}
                        </p>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 9C. TEMPORADA 2 — em breve até a virada; depois, T1 e T2 liberadas */}
            <section id="temporada-2" className="border-t border-[#e08a2e]/12 py-20 sm:py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-10 lg:grid-cols-2">
                  <div className="overflow-hidden rounded-sm border border-[#e08a2e]/30 bg-[#05070d]">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <SafeImage
                        src={DRAGONS[4].image}
                        alt="Aetherion, o dragão ancestral — a forma adulta que aguarda na Temporada 2"
                        fallbackTitle="Temporada 2"
                        accentHex={DRAGONS[4].accentHex}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <p className="inline-flex min-h-[32px] items-center rounded-sm border border-[#f2b25c]/60 bg-[#e08a2e]/12 px-3 py-1 text-xs font-bold tracking-[0.24em] text-[#f6d9a8] uppercase">
                      {isBeta ? 'Temporada 2 · Em breve' : 'Temporada 1 e 2 liberadas'}
                    </p>
                    <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-[#f5efe4] uppercase sm:text-4xl">
                      Seu dragão cresceu. Agora é hora de voar.
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#d4ccbe]">
                      Na Temporada 2 — O Despertar dos Céus, o dragão que você chocou e
                      criou na Temporada 1 já é adulto: você voa montado nele, com o
                      sopro saindo pela boca dele, pelo continente novo de 16
                      territórios. Heróis, dragões, equipamentos e inventário continuam
                      com você — conquista nunca volta para trás.
                    </p>
                    <ul className="mt-6 flex flex-col gap-3 text-sm leading-relaxed text-[#d4ccbe] sm:text-base">
                      <li className="flex gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#e08a2e]" aria-hidden="true" />
                        <span>
                          <strong className="text-[#f6d9a8]">Requisito:</strong> concluir a
                          Temporada 1 — as 28 fases da campanha e a derrota de Azrak, o
                          Devorador de Almas.
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-[#e08a2e]" aria-hidden="true" />
                        <span>
{isBeta ? (
                            <>
                              <strong className="text-[#f6d9a8]">Liberação:</strong> na
                              virada do ano, junto com o fim da fase beta.
                            </>
                          ) : (
                            <>
                              <strong className="text-[#f6d9a8]">Liberada:</strong>{' '}
                              Temporada 1 e Temporada 2 já estão liberadas para jogar.
                            </>
                          )}
                        </span>
                      </li>
                      <li className="flex gap-3">
                        <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#e08a2e]" aria-hidden="true" />
                        <span>
{isBeta ? (
                            <>
                              A Temporada 2 libera{' '}
                              <strong className="text-[#f6d9a8]">na virada do ano</strong>.
                              Quem joga agora vive a Temporada 1 e já prepara herói e
                              dragão para o voo.
                            </>
                          ) : (
                            <>
                              <strong className="text-[#f6d9a8]">
                                Temporada 1 e 2 liberadas.
                              </strong>{' '}
                              E a Temporada 3 já está em construção — um novo mundo vem
                              aí.
                            </>
                          )}
                        </span>
                      </li>
                    </ul>
                    <a
                      href={GAME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-8 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-sm bg-[#e08a2e] px-7 py-3 text-sm font-bold tracking-[0.16em] text-[#09080c] uppercase transition-colors hover:bg-[#f2b25c]"
                    >
                      <Play className="h-5 w-5" />
                      {isBeta ? 'Começar pela Temporada 1 — grátis' : 'Jogar Temporada 1 e 2 — grátis'}
                    </a>
                    <p className="mt-5 inline-flex min-h-[32px] items-center rounded-sm border border-[#f2b25c]/40 bg-[#0b101c]/70 px-3 py-1 text-xs font-bold tracking-[0.24em] text-[#f2b25c] uppercase">
                      Temporada 3 em construção
                    </p>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#ada598]">
                      Um novo mundo está nascendo: a Temporada 3 já está em construção,
                      com uma forma nova de viver DARKORIA. Acompanhe por aqui e pelo
                      Instagram {INSTAGRAM_HANDLE} — vem coisa grande aí.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* 3. A GUERRA ANCESTRAL & HISTÓRIA OFICIAL */}
            <section id="historia" className="border-t border-[#e08a2e]/12 py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="max-w-2xl"
                >
                  <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                    Crônica Oficial · 4 Capítulos
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                    A Guerra Ancestral
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
                    Percorra a origem de Azrak, o Devorador de Almas, a batalha dos cinco
                    dragões e o sacrifício que espalhou seus ovos pelo continente de Darkoria.
                  </p>
                </motion.div>

                {/* Full-width cinematic mural of the Ancient War — clean art + caption below */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6 }}
                  className="mt-10 flex flex-col overflow-hidden rounded-sm border border-[#e08a2e]/25 bg-zinc-950"
                >
                  <div className="aspect-video w-full overflow-hidden bg-[#05070d]">
                    <SafeImage
                      src={ANCIENT_WAR_ART}
                      alt="A Guerra Ancestral: os cinco dragões unindo seus poderes para selar Azrak"
                      fallbackTitle="A Guerra Ancestral"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="border-t border-[#e08a2e]/15 bg-zinc-950 p-5 sm:p-8">
                    <p className="text-xs font-medium tracking-[0.18em] text-[#f2b25c] uppercase">
                      Há dez mil anos
                    </p>
                    <p className="mt-1.5 max-w-2xl font-display text-lg font-semibold text-[#f5efe4] sm:text-2xl">
                      O sacrifício dos cinco guardiões partiu o céu e selou a dimensão
                      proibida.
                    </p>
                  </div>
                </motion.div>

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  {/* Chapter tabs */}
                  <div className="flex flex-col gap-2 lg:col-span-4">
                    {STORY_CHAPTERS.map((chap, idx) => {
                      const active = idx === activeChapter;
                      return (
                        <button
                          key={chap.number}
                          type="button"
                          onClick={() => setActiveChapter(idx)}
                          className={`flex min-h-[72px] flex-col justify-center rounded-sm border px-5 py-4 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#e08a2e]/70 bg-[#101625]'
                              : 'border-[#ece5d8]/10 bg-[#080b14] hover:border-[#e08a2e]/35'
                          }`}
                        >
                          <span className="text-xs font-medium tracking-[0.14em] text-[#e08a2e] uppercase">
                            {chap.number} <span aria-hidden="true">·</span> {chap.era}
                          </span>
                          <span className="mt-1 font-display text-lg font-semibold text-[#f3ece0]">
                            {chap.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Active chapter prose */}
                  <div className="rounded-sm border border-[#e08a2e]/20 bg-[#0a0e18] p-6 sm:p-10 lg:col-span-8">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeChapter}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="text-xs font-medium tracking-[0.18em] text-[#e08a2e] uppercase">
                          {STORY_CHAPTERS[activeChapter].number} ·{' '}
                          {STORY_CHAPTERS[activeChapter].era}
                        </p>
                        <h3 className="mt-3 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
                          {STORY_CHAPTERS[activeChapter].title}
                        </h3>
                        <p className="mt-4 text-base font-medium leading-relaxed text-[#e3dcd0]">
                          {STORY_CHAPTERS[activeChapter].summary}
                        </p>
                        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#beb6a8] sm:text-base">
                          {STORY_CHAPTERS[activeChapter].paragraphs.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}
                        </div>

                        <blockquote className="mt-8 rounded-sm border border-[#e08a2e]/22 bg-[#141126] p-5 sm:p-6">
                          <p className="font-display text-base italic leading-relaxed text-[#f6d9a8] sm:text-lg">
                            “{STORY_CHAPTERS[activeChapter].dialogue.line}”
                          </p>
                          <footer className="mt-3 text-xs tracking-[0.14em] text-[#a9a093] uppercase">
                            — {STORY_CHAPTERS[activeChapter].dialogue.speaker}
                          </footer>
                        </blockquote>

                        <button
                          type="button"
                          onClick={() => navigate({ kind: 'timeline' })}
                          className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#f2b25c] uppercase hover:text-[#f5efe4] cursor-pointer"
                        >
                          Explorar Cronologia Oficial interativa
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. MAPA INTERATIVO DO MUNDO */}
            <WorldMapSection onOpenDragon={openDragon} />

            {/* 8. BESTIÁRIO DE MONSTROS E CHEFES */}
            <section id="bestiario" className="border-t border-[#e08a2e]/12 bg-[#070a12] py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                      Registro de Ameaças
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                      Bestiário de Monstros e Chefes
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        'Todos',
                        'Chefe Supremo',
                        'Guardião Corrompido',
                        'Criatura Ancestral',
                      ] as BestiaryFilter[]
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setBestiaryFilter(cat)}
                        className={`min-h-[44px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          bestiaryFilter === cat
                            ? 'border-[#e08a2e] bg-[#e08a2e]/15 text-[#f6d9a8]'
                            : 'border-[#ece5d8]/15 bg-[#0a0e18] text-[#b4ac9f] hover:border-[#e08a2e]/45'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Azrak Boss Spotlight — clean artwork above dark block */}
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55 }}
                  className="mt-10 flex flex-col overflow-hidden rounded-sm border border-[#8b5cf6]/45 bg-zinc-950"
                >
                  <div className="aspect-video w-full overflow-hidden bg-[#05070d]">
                    <SafeImage
                      src={AZRAK_BOSS_ART}
                      alt="Azrak, o Devorador de Almas emergindo da Fenda das Sombras"
                      fallbackTitle="AZRAK, o Devorador de Almas"
                      accentHex="#8b5cf6"
                      className="h-full w-full object-cover object-center"
                    />
                  </div>
                  <div className="border-t border-[#8b5cf6]/30 bg-zinc-950 p-6 sm:p-10">
                    <div className="max-w-2xl">
                      <p className="text-xs font-semibold tracking-[0.2em] text-[#b79cff] uppercase">
                        Chefe Supremo <span aria-hidden="true">·</span> Dimensão Proibida
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#f5efe4] sm:text-4xl">
                        AZRAK, o Devorador de Almas
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#d4ccdc] sm:text-base">
                        Preso há dez mil anos pelo sacrifício dos cinco dragões. Agora o selo
                        racha, e suas emanações corrompem cada canto de Darkoria.
                      </p>
                    </div>
                  </div>
                </motion.div>

                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {filteredBestiary.map((entry) => (
                    <article
                      key={entry.id}
                      className={`flex flex-col justify-between rounded-sm border p-6 ${
                        entry.id === 'azrak'
                          ? 'border-[#8b5cf6]/55 bg-[#17102a] md:col-span-2 lg:col-span-1'
                          : 'border-[#ece5d8]/12 bg-[#0b101c]'
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className="text-xs font-medium tracking-[0.12em] uppercase"
                            style={{ color: entry.accentHex }}
                          >
                            {entry.classification}
                          </span>
                          <Skull
                            className="h-4 w-4 shrink-0 opacity-70"
                            style={{ color: entry.accentHex }}
                          />
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4]">
                          {entry.name}
                        </h3>
                        <p className="mt-1 text-xs text-[#9c9487]">
                          {entry.region} <span aria-hidden="true">·</span> {entry.element}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-[#c2baab]">
                          {entry.description}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-[#ece5d8]/8 pt-4 text-xs text-[#a59d90]">
                        <span className="font-medium text-[#f2b25c]">Ameaça:</span>{' '}
                        {entry.threatLevel} <span aria-hidden="true">·</span> {entry.loreOrigin}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 6. GALERIA DOS HERÓIS */}
            <section id="herois" className="border-t border-[#e08a2e]/12 bg-[#070a12] py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                    Protagonistas de Darkoria
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                    Galeria dos Heróis
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
                    Conheça Kael, Morvan, Lunara, Ryker e Theron — os cinco heróis jogáveis
                    oficiais na luta contra o enfraquecimento do selo. Selecione um herói para
                    abrir seu dossiê completo.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {HEROES.map((hero, idx) => (
                    <motion.button
                      key={hero.id}
                      type="button"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                      onClick={() => openHero(hero.id)}
                      className="group flex flex-col overflow-hidden rounded-sm border border-[#ece5d8]/12 bg-[#0b101c] text-left transition-colors hover:border-[#e08a2e]/65 cursor-pointer"
                    >
                      <div className="aspect-[3/4] w-full overflow-hidden bg-[#05070d]">
                        <SafeImage
                          src={hero.image}
                          alt={`${hero.name} — ${hero.title}`}
                          fallbackTitle={hero.name}
                          accentHex={hero.accentHex}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between border-t border-[#ece5d8]/10 bg-zinc-950 p-6">
                        <div>
                          <p
                            className="text-xs font-medium tracking-[0.16em] uppercase"
                            style={{ color: hero.accentHex }}
                          >
                            {hero.archetype}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-semibold tracking-[0.1em] text-[#f5efe4]">
                            {hero.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#9e9688]">{hero.origin}</p>
                          <p className="mt-1 font-display text-base font-semibold text-[#f2b25c]">
                            {hero.title}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a3]">
                            {hero.shortSummary}
                          </p>
                        </div>
                        <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#f2b25c] uppercase">
                          Ver ficha completa
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </section>

            {/* 4. OS CINCO OVOS PERDIDOS */}
            <section className="border-t border-[#e08a2e]/12 bg-[#070a12] py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                    A Dispersão Mágica
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                    Os Cinco Ovos Perdidos
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
                    No instante do sacrifício, a explosão do selo lançou cinco relíquias vivas
                    aos extremos do continente. Cada ovo guarda a semente de um dragão ancestral.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
                  {DRAGONS.map((dragon, idx) => (
                    <motion.button
                      key={`egg-${dragon.id}`}
                      type="button"
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.45, delay: idx * 0.06 }}
                      onClick={() => openDragon(dragon.id)}
                      className="group relative flex flex-col justify-between overflow-hidden rounded-sm border border-[#ece5d8]/14 bg-[#0b101c] text-left transition-colors hover:border-[#e08a2e]/65 cursor-pointer"
                    >
                      {/* Clean unobstructed artwork above card body */}
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#ece5d8]/10 bg-[#05070d]">
                        <SafeImage
                          src={dragon.image}
                          alt={`Ovo ${dragon.eggTitle} de ${dragon.name}`}
                          fallbackTitle={dragon.eggTitle}
                          accentHex={dragon.accentHex}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-[#8e8679] tabular-nums">
                              0{idx + 1}
                            </span>
                            <span
                              className="font-medium tracking-[0.12em] uppercase"
                              style={{ color: dragon.accentHex }}
                            >
                              {dragon.element}
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-lg font-semibold text-[#f5efe4]">
                            {dragon.eggTitle}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-[#d8c7a3]">
                            Ovo de {dragon.name}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[#b2aa9c]">
                            {dragon.eggRegion}
                          </p>
                          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#9a9285]">
                            {dragon.eggLore}
                          </p>
                        </div>

                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#f2b25c]">
                          Explorar relicário
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </section>

            {/* 5. GALERIA DOS CINCO DRAGÕES */}
            <section id="dragoes" className="border-t border-[#e08a2e]/12 py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                      Panteão Elemental
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                      Os Cinco Dragões Ancestrais
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
                      Clique em qualquer dragão para abrir sua página individual completa com
                      origem, poderes, habilidades, incubação e estágios evolutivos.
                    </p>
                  </div>
                </div>

                {/* Asymmetric editorial grid (2 prominent + 3 balanced) */}
                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-6">
                  {DRAGONS.map((dragon, idx) => {
                    const spanClass = idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
                    return (
                      <button
                        key={dragon.id}
                        type="button"
                        onClick={() => openDragon(dragon.id)}
                        className={`group overflow-hidden rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] text-left transition-colors hover:border-[#e08a2e]/65 cursor-pointer ${spanClass}`}
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#ece5d8]/10 bg-[#05070d]">
                          <SafeImage
                            src={dragon.image}
                            alt={`${dragon.name} — ${dragon.element}`}
                            fallbackTitle={dragon.name}
                            accentHex={dragon.accentHex}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>

                        <div className="p-6">
                          <p
                            className="text-xs font-medium tracking-[0.18em] uppercase"
                            style={{ color: dragon.accentHex }}
                          >
                            Elemento {dragon.element}
                          </p>
                          <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[0.08em] text-[#f5efe4]">
                            {dragon.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#d7c6a0]">
                            {dragon.title}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-[#b8b0a2]">
                            {dragon.shortSummary}
                          </p>
                          <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-[#f2b25c] uppercase">
                            Abrir página do dragão
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* 9. SISTEMA DE EVOLUÇÃO DOS DRAGÕES */}
            <section className="border-t border-[#e08a2e]/12 py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                    Progressão Draconiana
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                    Sistema de Evolução dos Dragões
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
                    Do ovo adormecido até a forma ancestral completa: acompanhe os cinco
                    estágios de crescimento do seu dragão, da casca rachada ao voo da
                    forma ancestral, em arte pintada fiel aos cinco dragões ancestrais.
                  </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {EVOLUTION_STAGES.map((stage) => (
                    <div
                      key={stage.index}
                      className="flex flex-col justify-between rounded-sm border border-[#e08a2e]/18 bg-[#0a0e18] p-6"
                    >
                      <div>
                        <span className="font-mono text-xs font-medium tracking-[0.14em] text-[#e08a2e] tabular-nums">
                          0{stage.index} · {stage.phase.toUpperCase()}
                        </span>
                        <h3 className="mt-3 font-display text-lg font-semibold text-[#f5efe4]">
                          {stage.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#bcb4a6]">
                          {stage.description}
                        </p>
                      </div>
                      <div className="mt-5 border-t border-[#ece5d8]/8 pt-4 text-xs text-[#9c9487]">
                        <span className="block text-[#f2b25c]">{stage.requirement}</span>
                        <span className="mt-1 block">{stage.visualTransformation}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>


            {/* 10. GALERIA OFICIAL DO UNIVERSO */}
            <section className="border-t border-[#e08a2e]/12 bg-[#070a12] py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                      Acervo Visual · {GALLERY_ITEMS.length} Obras Exclusivas
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                      Galeria Cinematográfica
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(
                      ['Todas', 'Dragões', 'Heróis', 'Cenários & Guerra', 'Chefes'] as const
                    ).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setGalleryCategory(cat)}
                        className={`min-h-[44px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          galleryCategory === cat
                            ? 'border-[#e08a2e] bg-[#e08a2e]/15 text-[#f6d9a8]'
                            : 'border-[#ece5d8]/15 bg-[#0a0e18] text-[#b4ac9f] hover:border-[#e08a2e]/45'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredGallery.map((item) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setLightboxImage(item)}
                      className="group relative overflow-hidden rounded-sm border border-[#ece5d8]/12 bg-[#05070d] text-left cursor-pointer"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <SafeImage
                          src={item.image}
                          alt={item.title}
                          fallbackTitle={item.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="flex items-center justify-between gap-3 border-t border-[#ece5d8]/8 bg-[#0a0e18] px-4 py-3">
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-sm font-semibold text-[#f3ece0]">
                            {item.title}
                          </h3>
                          <p className="truncate text-xs text-[#9e9688]">{item.caption}</p>
                        </div>
                        <Maximize2 className="h-4 w-4 shrink-0 text-[#e08a2e] opacity-70 transition-opacity group-hover:opacity-100" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>


            {/* 10B. ATUALIZAÇÕES DO JOGO */}
            <section id="novidades" className="border-t border-[#e08a2e]/12 py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
                    Crônica do Reino · Atualizações
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
                    Novidades de Darkoria
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
                    O jogo continua evoluindo. Veja o que entrou nas atualizações mais
                    recentes.
                  </p>
                </div>

                <div className="mt-12 flex flex-col gap-4">
                  {(mostrarTodasNovidades ? PATCH_NOTES : PATCH_NOTES.slice(0, 3)).map((note) => (
                    <article
                      key={`${note.date}-${note.title}`}
                      className="rounded-sm border border-[#e08a2e]/18 bg-[#0a0e18] p-6 sm:p-8"
                    >
                      <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#e08a2e] uppercase">
                        {note.date}
                      </p>
                      <h3 className="mt-3 font-display text-xl font-semibold text-[#f5efe4]">
                        {note.title}
                      </h3>
                      <ul className="mt-4 flex flex-col gap-2.5">
                        {note.items.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-relaxed text-[#bcb4a6]"
                          >
                            <Sparkles
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#e08a2e]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>

                {PATCH_NOTES.length > 3 && (
                  <div className="mt-8 text-center">
                    <button
                      type="button"
                      onClick={() => setMostrarTodasNovidades((v) => !v)}
                      aria-expanded={mostrarTodasNovidades}
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#f2b25c]/55 bg-[#0b101c] px-7 py-3 text-xs font-bold tracking-[0.16em] text-[#f6d9a8] uppercase transition-colors hover:border-[#f2b25c] hover:bg-[#e08a2e]/15 cursor-pointer"
                    >
                      {mostrarTodasNovidades
                        ? 'Mostrar só as 3 últimas'
                        : `Ver todas as novidades (${PATCH_NOTES.length})`}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </section>

            {/* 1B. POSTER OFICIAL DA FASE BETA — some depois da virada */}
            {isBeta && (
            <section id="fase-beta" className="border-b border-[#e08a2e]/18 bg-[#070a12] py-14 sm:py-20">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <div className="overflow-hidden rounded-sm border border-[#e08a2e]/30 bg-[#05070d]">
                  <SafeImage
                    src={BETA_POSTER_ART}
                    alt="Poster oficial: DARKORIA em fase beta até a virada do ano — jogue grátis no celular"
                    fallbackTitle="DARKORIA — Fase Beta"
                    className="aspect-[1200/630] w-full object-cover"
                  />
                  <div className="flex flex-col items-start gap-4 border-t border-[#e08a2e]/18 bg-[#0a0e18] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.22em] text-[#f2b25c] uppercase">
                        Fase beta até a virada do ano
                      </p>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#d4ccbe] sm:text-base">
                        O DARKORIA já pode ser jogado grátis no celular, sem baixar.
                        A fase beta termina na{' '}
                        <strong className="text-[#f6d9a8]">virada do ano</strong> —
                        até lá, jogue, explore e conte o que achou.
                      </p>
                    </div>
                    <a
                      href={GAME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-sm bg-[#e08a2e] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#09080c] uppercase transition-colors hover:bg-[#f2b25c] whitespace-nowrap"
                    >
                      Jogar grátis
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                  <div className="border-t border-[#e08a2e]/18 bg-[#070a12] p-5 sm:p-7">
                    <h2 className="font-display text-xl font-semibold text-[#f5efe4] sm:text-2xl">
                      O que esperar da fase beta
                    </h2>
                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-4">
                        <h3 className="text-sm font-semibold tracking-[0.14em] text-[#f2b25c] uppercase">
                          Possíveis erros
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                          Personagens, dragões, mapas ou funcionalidades podem apresentar
                          problemas temporários enquanto o jogo é testado e ajustado.
                        </p>
                      </div>
                      <div className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-4">
                        <h3 className="text-sm font-semibold tracking-[0.14em] text-[#f2b25c] uppercase">
                          Atualizações
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                          Correções e melhorias entram em atualizações contínuas durante
                          toda a fase beta, até a virada do ano.
                        </p>
                      </div>
                      <div className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-4">
                        <h3 className="text-sm font-semibold tracking-[0.14em] text-[#f2b25c] uppercase">
                          Progresso protegido
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                          Trabalhamos para proteger o progresso dos jogadores e as
                          manutenções serão comunicadas. Ainda assim, por ser uma fase
                          beta, não prometemos preservação absoluta em todas as situações.
                        </p>
                      </div>
                      <div className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-4">
                        <h3 className="text-sm font-semibold tracking-[0.14em] text-[#f2b25c] uppercase">
                          Seu feedback importa
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                          Achou um erro ou tem uma ideia de melhoria? Conte para a gente —
                          o retorno dos jogadores guia as próximas correções.
                        </p>
                        <button
                          type="button"
                          onClick={() => navigate({ kind: 'support' })}
                          className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#e08a2e]/55 bg-[#e08a2e]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#f6d9a8] uppercase transition-colors hover:bg-[#e08a2e] hover:text-[#09080c] cursor-pointer"
                        >
                          Relatar erro ou sugerir melhoria
                        </button>
                      </div>
                    </div>
                    <h3 className="mt-7 text-sm font-semibold tracking-[0.14em] text-[#f2b25c] uppercase">
                      Etapas da apresentação
                    </h3>
                    <ol className="mt-3 grid gap-3 sm:grid-cols-3">
                      <li className="rounded-sm border border-[#e08a2e]/45 bg-[#e08a2e]/10 p-4">
                        <p className="font-display text-base font-semibold text-[#f6d9a8]">
                          1. Identificação <span className="text-[#f2b25c]">(atual)</span>
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#d4ccbe]">
                          O jogo se apresenta em fase beta, com poster, previsão até a
                          virada do ano e canal de feedback aberto.
                        </p>
                      </li>
                      <li className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-4">
                        <p className="font-display text-base font-semibold text-[#f5efe4]">
                          2. Após validação
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#d4ccbe]">
                          Com os testes e correções validados, a apresentação é atualizada
                          para a etapa seguinte.
                        </p>
                      </li>
                      <li className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-4">
                        <p className="font-display text-base font-semibold text-[#f5efe4]">
                          3. Lançamento oficial
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#d4ccbe]">
                          Fim da fase beta e apresentação do DARKORIA como jogo lançado.
                        </p>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </section>
            )}

            {/* 1C. TAMBÉM ESTAMOS NESSES LUGARES */}
            <section id="canais-oficiais" className="border-b border-[#e08a2e]/18 bg-[#0a0e18] py-14 sm:py-20">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#f2b25c] uppercase">
                  Canais oficiais
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
                  Também estamos nesses lugares
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#d4ccbe] sm:text-base">
                  O DARKORIA está crescendo como jogo e como marca. Siga, jogue e
                  {isBeta ? ' acompanhe a fase beta também nestes lugares:' : ' acompanhe o jogo também nestes lugares:'}
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[
                    {
                      name: 'Game Jolt',
                      detail: 'Página do jogo — conheça e jogue por lá',
                      href: GAMEJOLT_URL,
                    },
                    {
                      name: 'IndieDB',
                      detail: 'O diretório clássico dos jogos indie',
                      href: INDIEDB_URL,
                    },
                    {
                      name: 'IGDB',
                      detail: 'O banco de dados que alimenta outros sites de jogos',
                      href: IGDB_URL,
                    },
                    {
                      name: 'itch.io',
                      detail: 'Mais um lugar para conhecer e jogar o DARKORIA',
                      href: ITCH_URL,
                    },
                    {
                      name: 'TikTok @darkoria.rpg',
                      detail: 'Vídeos curtos do jogo, heróis e dragões',
                      href: TIKTOK_URL,
                    },
                    {
                      name: `Instagram ${INSTAGRAM_HANDLE}`,
                      detail: 'Artes, bastidores e avisos rápidos, todo dia',
                      href: INSTAGRAM_URL,
                    },
                  ].map((channel) => (
                    <a
                      key={channel.name}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-sm border border-[#ece5d8]/12 bg-[#070a12] p-5 transition-colors hover:border-[#e08a2e]/55"
                    >
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-display text-lg font-semibold text-[#f6d9a8]">
                          {channel.name}
                        </span>
                        <ExternalLink className="h-4 w-4 shrink-0 text-[#e08a2e] transition-transform group-hover:translate-x-0.5" />
                      </span>
                      <span className="mt-2 block text-sm leading-relaxed text-[#d4ccbe]">
                        {channel.detail}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            {/* 1C2. CRIADORES DE DARKORIA — VÍDEOS CURTOS DA COMUNIDADE */}
            <section id="criadores" className="border-b border-[#e08a2e]/18 bg-[#070a12] py-14 sm:py-20">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#f2b25c] uppercase">
                  Criadores de Darkoria
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
                  Grave, poste e apareça no reino
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#d4ccbe] sm:text-base">
                  A Lunara, elfa do jogo, é a apresentadora oficial dos nossos vídeos
                  curtos: ela conta as novidades e as dicas do reino. E você também
                  pode criar: grave um vídeo vertical curto jogando — achando o ovo,
                  montando no dragão ou enfrentando um chefe — e poste marcando o
                  perfil oficial.
                </p>
                <div className="mt-6 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-5">
                    <h3 className="font-display text-base font-semibold text-[#f6d9a8]">
                      1. Grave jogando
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                      Vídeo vertical de 15 a 60 segundos, direto do celular, sem
                      precisar aparecer. Mostre o momento mais bonito ou mais
                      difícil da sua partida.
                    </p>
                  </div>
                  <div className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-5">
                    <h3 className="font-display text-base font-semibold text-[#f6d9a8]">
                      2. Poste e marque
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                      Use a hashtag #DarkoriaRPG, marque {INSTAGRAM_HANDLE} e
                      comente a palavra DRAGÃO no post fixado para a equipe achar
                      seu vídeo.
                    </p>
                  </div>
                  <div className="rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-5">
                    <h3 className="font-display text-base font-semibold text-[#f6d9a8]">
                      3. Destaque da semana
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                      Os melhores vídeos são repostados no perfil oficial e os
                      destaques da semana ganham prêmio dentro do jogo — ouro,
                      cristais e skin só visual, nunca poder. Sem promessa de
                      dinheiro: é diversão e reconhecimento no reino.
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#e08a2e] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#09080c] uppercase transition-colors hover:bg-[#f2b25c]"
                  >
                    Ver o Instagram oficial
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={GAME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-[#e08a2e]/55 bg-[#e08a2e]/10 px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#f6d9a8] uppercase transition-colors hover:bg-[#e08a2e] hover:text-[#09080c]"
                  >
                    Jogar grátis e gravar
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </section>

            {/* 1D. PERGUNTAS FREQUENTES — BETA E PLATAFORMAS */}
            <section id="perguntas" className="border-b border-[#e08a2e]/18 bg-[#070a12] py-14 sm:py-20">
              <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <p className="text-xs font-semibold tracking-[0.22em] text-[#f2b25c] uppercase">
                  Perguntas frequentes
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
                  {isBeta ? 'Beta e plataformas, sem rodeio' : 'Plataformas, sem rodeio'}
                </h2>
                <div className="mt-6 grid gap-3">
                  {[
                    {
                      q: 'O DARKORIA é grátis? Preciso baixar?',
                      a: 'É grátis e não precisa baixar: jogue direto no navegador do celular ou do computador pelo botão Jogar agora. No Android, dá para instalar como aplicativo na tela inicial, também grátis.',
                    },
                    ...(isBeta
                      ? [
                          {
                            q: 'Até quando vai a fase beta?',
                            a: 'A fase beta termina na virada do ano, à meia-noite de 31 de dezembro para 1º de janeiro de 2027. Depois disso o DARKORIA segue como jogo normal, recebendo atualizações contínuas.',
                          },
                        ]
                      : []),
                    {
                      q: 'Vai ter versão para PC?',
                      a: isBeta ? 'Vai. A versão PC chega depois da fase beta, com o jogo já validado pelos jogadores. Entre na lista de espera pelo Instagram @darkoria.rpg para ser avisado no lançamento.' : 'Vai. A versão PC chega depois, com o jogo já validado pelos jogadores. Entre na lista de espera pelo Instagram @darkoria.rpg para ser avisado no lançamento.',
                    },
                    {
                      q: 'E no iPhone?',
                      a: 'No iPhone, jogue pelo navegador (Safari ou Chrome), sem baixar. A versão de loja para iOS entra nos planos depois do lançamento oficial.',
                    },
                    {
                      q: 'Meu progresso fica guardado?',
                      a: isBeta ? 'Sim: entrando com sua conta, heróis, dragões e conquistas ficam guardados e conquista nunca volta para trás. Por ser fase beta, trabalhamos para proteger tudo e comunicamos manutenções, sem promessa de preservação absoluta.' : 'Sim: entrando com sua conta, heróis, dragões e conquistas ficam guardados e conquista nunca volta para trás. Trabalhamos para proteger tudo e comunicamos manutenções.',
                    },
                    {
                      q: 'Tem compra de verdade dentro do jogo?',
                      a: isBeta ? 'Ainda não. Na fase beta, nada é vendido com dinheiro real: cristais e itens são conquistados jogando. Skins mudam só o visual, nunca o poder.' : 'Ainda não. Nada é vendido com dinheiro real: cristais e itens são conquistados jogando. Skins mudam só o visual, nunca o poder.',
                    },
                    {
                      q: 'Achei um erro. Onde conto?',
                      a: isBeta ? 'Na seção da fase beta aqui da página inicial tem o botão “Relatar erro ou sugerir melhoria”. Também dá para falar com a gente pelo Instagram @darkoria.rpg.' : 'Fala com a gente pelo Instagram @darkoria.rpg ou pelo suporte do site.',
                    },
                  ].map((item) => (
                    <details
                      key={item.q}
                      className="group rounded-sm border border-[#ece5d8]/12 bg-[#0a0e18] p-5"
                    >
                      <summary className="cursor-pointer font-display text-base font-semibold text-[#f6d9a8] marker:text-[#e08a2e]">
                        {item.q}
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#d4ccbe] sm:text-base">
                        {item.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </section>

            {/* 11. BAIXAR / INSTALAR O JOGO — DISTRIBUIÇÃO */}
            <section
              id="baixar"
              className="border-t border-[#e08a2e]/25 bg-[#070a12] py-20 sm:py-28"
            >
              <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                <EclipseRachado className="mx-auto h-16 w-16" />
                <p className="mt-5 text-xs font-medium tracking-[0.22em] text-[#f2b25c] uppercase">
                  O Chamado Está Feito
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold text-[#f5efe4] sm:text-5xl">
                  A noite já começou. Você vem?
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#d4ccbe]">
                  Encontre os cinco ovos e desperte os dragões. Abra o DARKORIA no
                  celular e toque em{' '}
                  <strong className="text-[#f6d9a8]">“Instalar o jogo”</strong> para ele
                  virar um aplicativo na sua tela inicial, com ícone próprio e tela
                  cheia.
                </p>

                <div className="mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-2">
                  <div className="rounded-sm border border-[#e08a2e]/25 bg-[#05070d]/70 p-4">
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#f2b25c] uppercase">
                      <Smartphone className="h-4 w-4" /> Android
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                      Abra o link do jogo e toque em “Instalar o jogo”. Confirme e o
                      DARKORIA aparece na tela inicial.
                    </p>
                  </div>
                  <div className="rounded-sm border border-[#e08a2e]/25 bg-[#05070d]/70 p-4">
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#f2b25c] uppercase">
                      <Smartphone className="h-4 w-4" /> iPhone
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#d4ccbe]">
                      Abra o link no Safari, toque em Compartilhar e depois em
                      “Adicionar à Tela de Início”.
                    </p>
                  </div>
                </div>

                <p className="mx-auto mt-6 max-w-2xl break-all text-sm text-[#bdb5a7]">
                  Link oficial do jogo:{' '}
                  <a
                    href={GAME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#f2b25c] underline decoration-[#e08a2e]/50 underline-offset-4 hover:text-[#f6d9a8]"
                  >
                    darkoria-rpg.vercel.app
                  </a>
                </p>

                <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <a
                    href={GAME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm bg-[#e08a2e] px-8 py-3 text-xs font-semibold tracking-[0.16em] text-[#09080c] uppercase transition-colors hover:bg-[#f2b25c]"
                  >
                    <Download className="h-4 w-4" />
                    Baixar / Instalar o jogo
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={shareGameLink}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm border border-[#f2b25c]/55 bg-[#05070d]/60 px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#f6d9a8] uppercase backdrop-blur-sm transition-colors hover:bg-[#e08a2e]/15 cursor-pointer"
                  >
                    {gameLinkCopied ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Share2 className="h-4 w-4" />
                    )}
                    {gameLinkCopied ? 'Link copiado' : 'Compartilhar o jogo'}
                  </button>
                  <button
                    type="button"
                    onClick={downloadWhitepaper}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-sm border border-[#f2b25c]/35 bg-transparent px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#d4ccbe] uppercase transition-colors hover:bg-[#e08a2e]/10 cursor-pointer"
                  >
                    <FileDown className="h-4 w-4" />
                    Baixar Whitepaper (PDF)
                  </button>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="no-print fixed inset-0 z-[100] flex items-center justify-center bg-[#03050a]/92 p-4 backdrop-blur-sm"
            onClick={() => setLightboxImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative max-w-5xl w-full overflow-hidden rounded-sm border border-[#e08a2e]/30 bg-[#0a0e18]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Fechar imagem"
                className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#ece5d8]/25 bg-[#05070d]/80 text-[#f5efe4] hover:border-[#e08a2e] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="max-h-[76vh] overflow-hidden bg-[#05070d]">
                <SafeImage
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                  fallbackTitle={lightboxImage.title}
                  className="mx-auto max-h-[76vh] w-full object-contain"
                />
              </div>
              <div className="border-t border-[#e08a2e]/15 px-5 py-4">
                <h3 className="font-display text-lg font-semibold text-[#f5efe4]">
                  {lightboxImage.title}
                </h3>
                <p className="mt-1 text-sm text-[#bdb5a7]">{lightboxImage.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
