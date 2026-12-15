import { ArrowLeft, ArrowRight, ExternalLink, Shield } from 'lucide-react';
import { GAME_URL, HEROES, type HeroData, type HeroId } from '../data/darkoria';
import { SafeImage } from './SafeImage';

interface HeroDetailPageProps {
  hero: HeroData;
  onBack: () => void;
  onSelectHero: (id: HeroId) => void;
}

export function HeroDetailPage({ hero, onBack, onSelectHero }: HeroDetailPageProps) {
  const currentIdx = HEROES.findIndex((h) => h.id === hero.id);
  const nextHero = HEROES[(currentIdx + 1) % HEROES.length];

  return (
    <article className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#ebe6dc]/20 px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#ebe6dc] uppercase transition-colors hover:border-[#c9a255] hover:text-[#f3e4be] cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar à galeria
      </button>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Exclusive Character Portrait Column */}
        <div className="overflow-hidden rounded-sm border border-[#c9a255]/25 bg-[#0b0a0f] lg:col-span-5">
          <div className="aspect-[3/4] w-full overflow-hidden bg-[#060508]">
            <SafeImage
              src={hero.image}
              alt={`${hero.name} — ${hero.title}`}
              fallbackTitle={hero.name}
              accentHex={hero.accentHex}
              loading="eager"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="border-t border-[#c9a255]/15 bg-[#0f0d14] p-5 text-xs leading-relaxed text-[#a8a092]">
            {hero.canonNote}
          </div>
        </div>

        {/* Lore & Kit Column */}
        <div className="space-y-10 lg:col-span-7">
          <header className="border-b border-[#ebe6dc]/10 pb-8">
            <p
              className="text-xs font-semibold tracking-[0.2em] uppercase"
              style={{ color: hero.accentHex }}
            >
              {hero.archetype} <span aria-hidden="true">·</span> {hero.origin}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[0.12em] text-[#f5efe4] sm:text-5xl">
              {hero.name}
            </h1>
            <p className="mt-2 font-display text-xl text-[#e2c583]">{hero.title}</p>
            <p className="mt-4 text-base leading-relaxed text-[#d4cdc0]">
              {hero.shortSummary}
            </p>
          </header>

          <section>
            <h2 className="font-display text-2xl font-semibold text-[#f3e4be]">
              História e Origem
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#ccc4b6]">{hero.story}</p>
          </section>

          <section className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-sm border border-[#ebe6dc]/10 bg-[#0d0c12] p-5">
              <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-[#e2c583] uppercase">
                Personalidade
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#c2baab]">
                {hero.personality}
              </p>
            </div>
            <div className="rounded-sm border border-[#ebe6dc]/10 bg-[#0d0c12] p-5">
              <h2 className="font-display text-sm font-semibold tracking-[0.14em] text-[#e2c583] uppercase">
                Ligação com os Dragões
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#c2baab]">
                {hero.dragonRelation}
              </p>
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-[#f3e4be]">
              Habilidades
            </h2>
            <div className="mt-4 space-y-4">
              {hero.abilities.map((ab) => (
                <div
                  key={ab.name}
                  className="rounded-sm border border-[#ebe6dc]/10 bg-[#0d0c12] p-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-[#f5efe4]">
                      {ab.name}
                    </h3>
                    <span
                      className="text-xs font-medium tracking-[0.12em] uppercase"
                      style={{ color: hero.accentHex }}
                    >
                      {ab.role}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#bfb7a8]">
                    {ab.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-[#f3e4be]">
              Equipamentos de Referência
            </h2>
            <ul className="mt-4 divide-y divide-[#ebe6dc]/10 rounded-sm border border-[#ebe6dc]/10 bg-[#0d0c12] px-5">
              {hero.equipment.map((eq) => (
                <li key={eq.slot} className="flex items-start gap-4 py-4">
                  <Shield
                    className="mt-1 h-4 w-4 shrink-0"
                    style={{ color: hero.accentHex }}
                  />
                  <div>
                    <p className="text-xs text-[#9b9386]">{eq.slot}</p>
                    <p className="font-display text-base font-semibold text-[#f3ece0]">
                      {eq.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#b8b0a2]">{eq.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-4 border-t border-[#ebe6dc]/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <a
              href={GAME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#c9a255] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase transition-colors hover:bg-[#e2c583]"
            >
              Jogar com {hero.name}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => onSelectHero(nextHero.id)}
              className="inline-flex min-h-[44px] items-center gap-2 text-sm text-[#d4cdc0] transition-colors hover:text-[#f3e4be] cursor-pointer"
            >
              Próximo herói: <strong className="font-display">{nextHero.name}</strong>
              <ArrowRight className="h-4 w-4 text-[#c9a255]" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
