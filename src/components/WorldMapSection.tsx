import { ArrowRight, Compass, MapPin, Skull, X } from 'lucide-react';
import { useState } from 'react';
import { REGIONS, WORLD_ATLAS_ART, type DragonId, type MapSubLocation } from '../data/darkoria';
import { SafeImage } from './SafeImage';

interface WorldMapSectionProps {
  onOpenDragon: (id: DragonId) => void;
  standalone?: boolean;
}

export function WorldMapSection({ onOpenDragon, standalone = false }: WorldMapSectionProps) {
  const [selectedId, setSelectedId] = useState<DragonId>('ignar');
  const [selectedMap, setSelectedMap] = useState<MapSubLocation | null>(null);
  const activeRegion = REGIONS.find((r) => r.id === selectedId) || REGIONS[0];

  const handleSelectRegion = (id: DragonId) => {
    setSelectedId(id);
    setSelectedMap(null);
  };

  return (
    <section
      id="mapa"
      className={`${standalone ? 'pt-12 pb-24' : 'py-24 border-t border-[#c9a255]/12'}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.2em] text-[#c9a255] uppercase">
              Cartografia Oficial · 5 Regiões e 25 Mapas
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#f5efe4] sm:text-4xl">
              {standalone ? 'Atlas Ancestral de Darkoria' : 'O Mundo de Darkoria'}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#bdb5a7]">
              Selecione uma região no mapa ilustrado e clique em qualquer um dos cinco mapas
              para abrir sua ficha completa com cenário, história, criaturas e chefe local.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => {
              const isSelected = region.id === selectedId;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => handleSelectRegion(region.id)}
                  className={`min-h-[40px] rounded-sm border px-3.5 py-2 text-xs font-medium tracking-[0.1em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'border-[#c9a255] bg-[#c9a255]/15 text-[#f3e4be]'
                      : 'border-[#ebe6dc]/15 bg-[#0c0b10] text-[#b9b1a3] hover:border-[#c9a255]/45 hover:text-[#ebe6dc]'
                  }`}
                >
                  {region.dragonName}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Painted Dark Fantasy World Map with Interactive Pins */}
          <div className="lg:col-span-7 overflow-hidden rounded-sm border border-[#c9a255]/25 bg-[#09080d]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <SafeImage
                src={WORLD_ATLAS_ART}
                alt="Mapa ilustrado do continente de Darkoria com as cinco regiões ancestrais"
                fallbackTitle="Mapa de Darkoria"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060508]/65 via-transparent to-[#060508]/25" />

              {REGIONS.map((region) => {
                const isSelected = region.id === selectedId;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => handleSelectRegion(region.id)}
                    style={{
                      left: `${region.mapCenter.x}%`,
                      top: `${region.mapCenter.y}%`,
                    }}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 cursor-pointer focus-visible:outline-none ${
                      isSelected ? 'z-20' : 'z-10'
                    }`}
                    aria-label={`Selecionar ${region.name}`}
                  >
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform duration-200 ${
                        isSelected ? 'scale-115' : 'hover:scale-110'
                      }`}
                      style={{
                        borderColor: region.accentHex,
                        backgroundColor: isSelected ? region.accentHex : 'rgba(6,5,8,0.82)',
                        boxShadow: isSelected
                          ? `0 0 24px ${region.accentHex}99`
                          : '0 4px 14px rgba(0,0,0,0.65)',
                      }}
                    >
                      <MapPin
                        className="h-4 w-4"
                        style={{ color: isSelected ? '#08070b' : region.accentHex }}
                      />
                    </span>
                    <span
                      className={`rounded-sm border px-2 py-0.5 font-display text-[11px] font-semibold tracking-[0.12em] whitespace-nowrap transition-colors ${
                        isSelected
                          ? 'border-[#c9a255] bg-[#09080d]/95 text-[#f5efe4]'
                          : 'border-[#ebe6dc]/25 bg-[#09080d]/85 text-[#dfd7c9] group-hover:border-[#c9a255]/70'
                      }`}
                    >
                      {region.dragonName}
                    </span>
                  </button>
                );
              })}

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-2.5 text-[11px] tracking-[0.14em] text-[#cfc6b6] uppercase">
                <span>Atlas Ancestral</span>
                <span>
                  {activeRegion.name} · {activeRegion.element}
                </span>
              </div>
            </div>
          </div>

          {/* Active Region Detail Panel */}
          <div className="flex flex-col justify-between rounded-sm border border-[#c9a255]/20 bg-[#0d0c12] p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#ebe6dc]/10 pb-4">
                <div>
                  <p
                    className="text-xs font-medium tracking-[0.18em] uppercase"
                    style={{ color: activeRegion.accentHex }}
                  >
                    {activeRegion.element} <span aria-hidden="true">·</span> Guardião{' '}
                    {activeRegion.dragonName}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-[#f5efe4]">
                    {activeRegion.name}
                  </h3>
                </div>
                <Compass
                  className="h-6 w-6 shrink-0 opacity-60"
                  style={{ color: activeRegion.accentHex }}
                />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#ccc4b6]">
                {activeRegion.narrative}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 border-y border-[#ebe6dc]/8 py-3.5 text-xs sm:grid-cols-2">
                <div>
                  <span className="block text-[#8f877b]">Clima predominante</span>
                  <span className="mt-0.5 block font-medium text-[#e6dfd2]">
                    {activeRegion.climate}
                  </span>
                </div>
                <div>
                  <span className="block text-[#8f877b]">Criaturas locais</span>
                  <span className="mt-0.5 flex items-center gap-1 font-medium text-[#e6dfd2]">
                    <Skull className="h-3 w-3 shrink-0 text-[#c9a255]" />
                    {activeRegion.creatures.join(', ')}
                  </span>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#c9a255] uppercase">
                  Os 5 Mapas Oficiais da Região (clique para detalhes)
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {activeRegion.locations.map((loc) => (
                    <li key={loc.name}>
                      <button
                        type="button"
                        onClick={() => setSelectedMap(loc)}
                        className="w-full rounded-sm border border-[#ebe6dc]/8 bg-[#110f17]/70 px-3.5 py-2.5 text-left transition-colors hover:border-[#c9a255]/55 hover:bg-[#17141f] cursor-pointer"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="flex items-center gap-2 text-sm font-semibold text-[#f0e9dc]">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0"
                              style={{ color: activeRegion.accentHex }}
                            />
                            {loc.name}
                          </span>
                          <span className="text-xs font-medium text-[#a9a093] whitespace-nowrap">
                            {loc.danger}
                          </span>
                        </div>
                        <p className="mt-0.5 pl-5.5 text-xs leading-relaxed text-[#b2aa9c]">
                          {loc.description}
                        </p>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenDragon(activeRegion.id)}
              className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm border border-[#c9a255]/55 bg-[#c9a255]/10 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#f3e4be] uppercase transition-colors hover:bg-[#c9a255] hover:text-[#09080c] cursor-pointer"
            >
              Conhecer {activeRegion.dragonName}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Individual Map Dossier Modal */}
      {selectedMap && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#040306]/88 p-4 backdrop-blur-sm"
          onClick={() => setSelectedMap(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Ficha do mapa ${selectedMap.name}`}
        >
          <div
            className="relative w-full max-w-lg rounded-sm border border-[#c9a255]/35 bg-[#0d0c12] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMap(null)}
              aria-label="Fechar ficha do mapa"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#ebe6dc]/20 text-[#ebe6dc] hover:border-[#c9a255] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p
              className="text-xs font-semibold tracking-[0.18em] uppercase"
              style={{ color: activeRegion.accentHex }}
            >
              {activeRegion.name} <span aria-hidden="true">·</span> Perigo {selectedMap.danger}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-[#f5efe4]">
              {selectedMap.name}
            </h3>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <h4 className="font-display text-xs font-semibold tracking-[0.14em] text-[#e2c583] uppercase">
                  Cenário e História
                </h4>
                <p className="mt-1.5 leading-relaxed text-[#ccc4b6]">
                  {selectedMap.description} Este local integra o território sob influência de{' '}
                  {activeRegion.dragonName} e reflete as consequências do enfraquecimento do
                  selo.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4 border-t border-[#ebe6dc]/10 pt-4 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-xs font-semibold tracking-[0.14em] text-[#e2c583] uppercase">
                    Criaturas Associadas
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#bdb5a7]">
                    {activeRegion.creatures.join(' · ')}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-xs font-semibold tracking-[0.14em] text-[#e2c583] uppercase">
                    Chefe Correspondente
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#bdb5a7]">
                    {selectedMap.danger === 'Lendário'
                      ? `Guardião do Ovo de ${activeRegion.dragonName}`
                      : activeRegion.creatures[0]}
                  </p>
                </div>
              </div>
              <p className="border-t border-[#ebe6dc]/8 pt-3 text-[11px] leading-relaxed text-[#8f877b]">
                Nota de auditoria: encontros, drops e níveis exatos de chefe dentro de{' '}
                darkoria-rpg.netlify.app estão marcados como conteúdo pendente de confirmação.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
