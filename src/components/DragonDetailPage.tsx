import { ArrowLeft, ArrowRight, ExternalLink, MapPin } from 'lucide-react';
import { DRAGONS, GAME_URL, type DragonData, type DragonId } from '../data/darkoria';
import { SafeImage } from './SafeImage';

interface DragonDetailPageProps {
  dragon: DragonData;
  onBack: () => void;
  onSelectDragon: (id: DragonId) => void;
  onOpenMap: () => void;
}

export function DragonDetailPage({
  dragon,
  onBack,
  onSelectDragon,
  onOpenMap,
}: DragonDetailPageProps) {
  const currentIdx = DRAGONS.findIndex((d) => d.id === dragon.id);
  const prevDragon = DRAGONS[(currentIdx - 1 + DRAGONS.length) % DRAGONS.length];
  const nextDragon = DRAGONS[(currentIdx + 1) % DRAGONS.length];

  return (
    <article className="pb-24">
      {/* Clean top dragon showcase — zero text overlaid on artwork */}
      <div className="border-b border-[#c9a255]/18 bg-[#060508]">
        <div className="mx-auto max-w-7xl px-4 pt-8 pb-5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[42px] w-fit items-center gap-2 rounded-sm border border-[#ebe6dc]/25 bg-[#0c0b10] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#ebe6dc] uppercase transition-colors hover:border-[#c9a255] hover:text-[#f3e4be] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar à página inicial
          </button>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col overflow-hidden rounded-sm border border-[#c9a255]/20 bg-zinc-950">
            <div className="aspect-video max-h-[68vh] w-full overflow-hidden bg-[#060508]">
              <SafeImage
                src={dragon.image}
                alt={`${dragon.name} — ${dragon.title}`}
                fallbackTitle={dragon.name}
                accentHex={dragon.accentHex}
                loading="eager"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="border-t border-[#c9a255]/15 bg-zinc-950 p-6 sm:p-8 lg:p-10">
              <div className="max-w-3xl">
                <p
                  className="text-xs font-semibold tracking-[0.22em] uppercase"
                  style={{ color: dragon.accentHex }}
                >
                  Dragão Ancestral <span aria-hidden="true">·</span> Elemento {dragon.element}
                </p>
                <h1 className="mt-3 font-display text-4xl font-semibold tracking-[0.12em] text-[#f5efe4] sm:text-6xl">
                  {dragon.name}
                </h1>
                <p className="mt-2 font-display text-lg text-[#e2c583] sm:text-2xl">
                  {dragon.title}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#d6cfc2]">
                  {dragon.shortSummary}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="h-8" />
      </div>

      {/* Main editorial content */}
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Origin & Abilities */}
          <div className="space-y-12 lg:col-span-7">
            <section>
              <h2 className="font-display text-2xl font-semibold text-[#f3e4be]">
                História de Origem
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#cfc7b9]">
                {dragon.originStory}
              </p>
            </section>

            <section className="border-t border-[#ebe6dc]/10 pt-10">
              <h2 className="font-display text-2xl font-semibold text-[#f3e4be]">
                Personalidade e Temperamento
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#cfc7b9]">
                {dragon.personality}
              </p>
            </section>

            <section className="border-t border-[#ebe6dc]/10 pt-10">
              <h2 className="font-display text-2xl font-semibold text-[#f3e4be]">
                Habilidades Especiais
              </h2>
              <div className="mt-6 space-y-5">
                {dragon.specialAbilities.map((ab) => (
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
                        style={{ color: dragon.accentHex }}
                      >
                        {ab.type}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#bfb7a8]">
                      {ab.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right column: Powers, Egg Lore, Incubation & Hatching */}
          <aside className="space-y-8 lg:col-span-5">
            <div className="rounded-sm border border-[#c9a255]/20 bg-[#0d0c12] p-6 sm:p-7">
              <h2 className="font-display text-lg font-semibold text-[#f3e4be]">
                Poderes Elementais
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#ccc4b6]">
                {dragon.powers.map((power) => (
                  <li key={power} className="flex items-start gap-3">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45"
                      style={{ backgroundColor: dragon.accentHex }}
                    />
                    <span>{power}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-sm border border-[#c9a255]/20 bg-[#0d0c12] p-6 sm:p-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: dragon.accentHex }}>
                <MapPin className="h-4 w-4" />
                Onde o Ovo Foi Perdido
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4]">
                {dragon.eggRegion}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#c4bcb0]">
                {dragon.eggLocationDetail}
              </p>

              <div className="mt-6 space-y-4 border-t border-[#ebe6dc]/10 pt-5 text-sm">
                <div>
                  <h4 className="font-display text-xs font-semibold tracking-[0.16em] text-[#e2c583] uppercase">
                    História do Ovo
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-[#bfb7a8]">{dragon.eggLore}</p>
                </div>
                <div>
                  <h4 className="font-display text-xs font-semibold tracking-[0.16em] text-[#e2c583] uppercase">
                    Processo de Incubação
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-[#bfb7a8]">
                    {dragon.incubationProcess}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-xs font-semibold tracking-[0.16em] text-[#e2c583] uppercase">
                    O Nascimento
                  </h4>
                  <p className="mt-1.5 leading-relaxed text-[#bfb7a8]">
                    {dragon.hatchingEvent}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenMap}
                className="mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm border border-[#ebe6dc]/20 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#ebe6dc] uppercase transition-colors hover:border-[#c9a255] hover:text-[#f3e4be] cursor-pointer"
              >
                Ver região no mapa interativo
              </button>
            </div>
          </aside>
        </div>

        {/* Evolution Timeline for this Dragon */}
        <section className="mt-16 border-t border-[#c9a255]/18 pt-12">
          <p className="text-xs font-medium tracking-[0.2em] text-[#c9a255] uppercase">
            Linhagem Evolutiva
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
            Evolução de {dragon.name}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dragon.evolution.map((st) => (
              <div
                key={st.stage}
                className="rounded-sm border border-[#ebe6dc]/10 bg-[#0d0c12] p-5"
              >
                <span
                  className="font-mono text-xs font-semibold tracking-[0.16em]"
                  style={{ color: dragon.accentHex }}
                >
                  ESTÁGIO {st.stage}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-[#f5efe4]">
                  {st.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#b2aa9c]">
                  {st.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Dragon Switcher + Play CTA */}
        <div className="mt-16 flex flex-col gap-6 border-t border-[#ebe6dc]/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={() => onSelectDragon(prevDragon.id)}
            className="inline-flex min-h-[44px] items-center gap-3 text-left text-sm text-[#d4cdc0] transition-colors hover:text-[#f3e4be] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 text-[#c9a255]" />
            <span>
              <span className="block text-xs text-[#8f877b]">Dragão anterior</span>
              <span className="font-display font-semibold">{prevDragon.name}</span>
            </span>
          </button>

          <a
            href={GAME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#c9a255] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase transition-colors hover:bg-[#e2c583]"
          >
            Jogar Agora
            <ExternalLink className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => onSelectDragon(nextDragon.id)}
            className="inline-flex min-h-[44px] items-center justify-end gap-3 text-right text-sm text-[#d4cdc0] transition-colors hover:text-[#f3e4be] cursor-pointer"
          >
            <span>
              <span className="block text-xs text-[#8f877b]">Próximo dragão</span>
              <span className="font-display font-semibold">{nextDragon.name}</span>
            </span>
            <ArrowRight className="h-4 w-4 text-[#c9a255]" />
          </button>
        </div>
      </div>
    </article>
  );
}
