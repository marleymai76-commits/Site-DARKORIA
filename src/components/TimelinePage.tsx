import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { useState } from 'react';
import {
  ANCIENT_WAR_ART,
  AZRAK_BOSS_ART,
  DRAGONS,
  HERO_KEY_ART,
  type DragonId,
  type PageView,
} from '../data/darkoria';
import { SafeImage } from './SafeImage';

interface TimelineEra {
  id: string;
  order: string;
  period: string;
  title: string;
  status: 'História Oficial' | 'Era Presente' | 'Horizonte Futuro';
  accentHex: string;
  image?: string;
  summary: string;
  details: string[];
  keyFigures: string[];
  relatedDragonId?: DragonId;
}

const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: 'origem',
    order: '01',
    period: 'Antes da Memória Mortal',
    title: 'A Origem de Darkoria e os Cinco Guardiões',
    status: 'História Oficial',
    accentHex: '#dfc07e',
    image: HERO_KEY_ART,
    summary:
      'O continente encontra equilíbrio sob a proteção de Ignar, Glacius, Sylvara, Noxar e Aetherion.',
    details: [
      'Cada dragão ancestral governava um pilar natural indispensável: o calor da terra, o frio da memória, o ciclo vital das florestas, os limites silenciosos da noite e a luz das altitudes.',
      'Reinos mortais prosperaram sob essa harmonia durante eras inteiras, preservando santuários e registros no Templo da Eternidade.',
    ],
    keyFigures: ['Ignar', 'Glacius', 'Sylvara', 'Noxar', 'Aetherion'],
    relatedDragonId: 'aetherion',
  },
  {
    id: 'azrak',
    order: '02',
    period: 'A Queda da Primeira Luz',
    title: 'O Surgimento de Azrak, o Devorador de Almas',
    status: 'História Oficial',
    accentHex: '#8b5fbf',
    image: AZRAK_BOSS_ART,
    summary:
      'Da dimensão proibida emerge uma entidade faminta pela energia vital de todo o mundo.',
    details: [
      'Uma fenda rasgada no véu da realidade trouxe Azrak para Darkoria. Seu avanço corrompeu vales, congelou rios em lodo sombrio e apagou cidades inteiras.',
      'Nenhum exército mortal foi capaz de conter a invasão, forçando os cinco dragões ancestrais a unir seus poderes pela primeira e última vez.',
    ],
    keyFigures: ['Azrak, o Devorador de Almas'],
    relatedDragonId: 'noxar',
  },
  {
    id: 'guerra',
    order: '03',
    period: 'Há ~10.000 Anos',
    title: 'A Guerra Ancestral e o Grande Selo',
    status: 'História Oficial',
    accentHex: '#c43e2b',
    image: ANCIENT_WAR_ART,
    summary:
      'Os cinco dragões sacrificam seus próprios poderes para aprisionar Azrak.',
    details: [
      'Reunidos sobre o rasgo dimensional, os guardiões entrelaçaram fogo, gelo, natureza, sombras e luz em um selo único.',
      'Azrak foi aprisionado, mas o preço foi devastador: os cinco dragões desapareceram após o colapso mágico do ritual.',
    ],
    keyFigures: ['Ignar', 'Glacius', 'Sylvara', 'Noxar', 'Aetherion', 'Azrak'],
    relatedDragonId: 'ignar',
  },
  {
    id: 'ovos',
    order: '04',
    period: 'Logo Após a Explosão',
    title: 'O Desaparecimento dos Cinco Ovos',
    status: 'História Oficial',
    accentHex: '#5ea8d4',
    image: DRAGONS[1].image,
    summary:
      'A explosão do selo espalhou os cinco ovos draconianos por regiões distantes.',
    details: [
      'Brasa Imortal caiu na Cratera do Dragão; Lágrima de Safira no Abismo do Inverno; Semente do Primeiro Mundo sob a Árvore Ancestral; Coração do Eclipse na Fenda das Sombras; e Relíquia da Alvorada no Trono Celestial.',
      'Com a ausência dos dragões, as gerações seguintes transformaram sua história verdadeira em mito.',
    ],
    keyFigures: ['Os Cinco Ovos Perdidos'],
    relatedDragonId: 'glacius',
  },
  {
    id: 'lendas',
    order: '05',
    period: 'Milênios Silenciosos',
    title: 'A Era das Lendas',
    status: 'História Oficial',
    accentHex: '#4d9b6f',
    image: DRAGONS[3].image,
    summary:
      'O selo permanece firme enquanto civilizações erguem-se e ruem sobre marcas antigas.',
    details: [
      'As cinco regiões cicatrizam lentamente, mas preservam ruínas, lagos espelhados, florestas colossais e fortalezas abandonadas da guerra antiga.',
      'Estudiosos e cronistas preservam fragmentos das tabuletas que anunciam o eventual enfraquecimento da prisão.',
    ],
    keyFigures: ['Cronistas do Templo da Eternidade'],
    relatedDragonId: 'sylvara',
  },
  {
    id: 'presente',
    order: '06',
    period: 'Era Presente',
    title: 'O Selo Enfraquece',
    status: 'Era Presente',
    accentHex: '#c9a255',
    image: DRAGONS[2].image,
    summary:
      'Monstros retornam, regiões são corrompidas e os heróis iniciam a busca pelos ovos.',
    details: [
      'Emanações de Azrak reativam guardiões caídos e criam fendas nos cinco continentes. A escuridão ameaça consumir Darkoria novamente.',
      'Kael, Morvan e Lunara assumem a linha de frente dessa jornada para localizar os vestígios draconianos antes do rompimento final.',
    ],
    keyFigures: ['Kael', 'Morvan', 'Lunara'],
  },
  {
    id: 'despertar',
    order: '07',
    period: 'Horizonte Futuro',
    title: 'O Despertar dos Dragões e o Confronto Final',
    status: 'Horizonte Futuro',
    accentHex: '#e2c583',
    image: DRAGONS[4].image,
    summary:
      'Capítulo previsto: incubação, nascimento e evolução dos cinco dragões para enfrentar Azrak.',
    details: [
      'A narrativa prevê o reencontro dos cinco ovos, a restauração das forças ancestrais e a batalha decisiva contra o Devorador de Almas.',
      'Conteúdo pendente de confirmação quanto à ordem exata de lançamento das atualizações dentro de darkoria-rpg.netlify.app.',
    ],
    keyFigures: ['Os Cinco Dragões Despertos', 'Heróis de Darkoria'],
    relatedDragonId: 'aetherion',
  },
];

interface TimelinePageProps {
  onBack: () => void;
  onNavigate: (view: PageView) => void;
}

export function TimelinePage({ onBack, onNavigate }: TimelinePageProps) {
  const [selectedId, setSelectedId] = useState<string>('origem');
  const activeEra = TIMELINE_ERAS.find((e) => e.id === selectedId) || TIMELINE_ERAS[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <div className="border-b border-[#c9a255]/18 pb-10">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#c9a255] uppercase hover:text-[#f3e4be] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </button>

        <p className="text-xs font-medium tracking-[0.2em] text-[#c9a255] uppercase">
          Enciclopédia Oficial · Linha do Tempo
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#f5efe4] sm:text-5xl">
          Cronologia Oficial de Darkoria
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#bdb5a7]">
          Selecione cada marco histórico para acompanhar a trajetória desde o nascimento do
          continente até o despertar previsto dos cinco dragões ancestrais.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Vertical interactive timeline list */}
        <div className="lg:col-span-5">
          <div className="relative space-y-2 border-l border-[#c9a255]/25 pl-5">
            {TIMELINE_ERAS.map((era) => {
              const isSelected = era.id === selectedId;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedId(era.id)}
                  className={`relative block w-full rounded-sm border p-4 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? 'border-[#c9a255]/75 bg-[#131118]'
                      : 'border-[#ebe6dc]/10 bg-[#0b0a0f] hover:border-[#c9a255]/35'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[26px] top-5 h-2.5 w-2.5 rotate-45 border border-[#060508]"
                    style={{
                      backgroundColor: isSelected ? era.accentHex : '#4b453c',
                    }}
                  />
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono text-[#c9a255] tabular-nums">
                      {era.order} · {era.period}
                    </span>
                    <span className="text-[#9a9285]">{era.status}</span>
                  </div>
                  <h2 className="mt-1.5 font-display text-base font-semibold text-[#f3ece0]">
                    {era.title}
                  </h2>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Era Detail Card */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-sm border border-[#c9a255]/22 bg-[#0c0b10] lg:sticky lg:top-24">
            {activeEra.image && (
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#060508]">
                <SafeImage
                  src={activeEra.image}
                  alt={activeEra.title}
                  fallbackTitle={activeEra.title}
                  accentHex={activeEra.accentHex}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c0b10] via-[#0c0b10]/25 to-transparent" />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span
                  className="inline-flex items-center gap-1.5 font-medium tracking-[0.14em] uppercase"
                  style={{ color: activeEra.accentHex }}
                >
                  <Clock className="h-3.5 w-3.5" />
                  {activeEra.period}
                </span>
                <span aria-hidden="true" className="text-[#5c564e]">
                  ·
                </span>
                <span className="text-[#a9a194]">{activeEra.status}</span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
                {activeEra.title}
              </h2>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#e3dcd0]">
                {activeEra.summary}
              </p>

              <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#beb6a8] sm:text-base">
                {activeEra.details.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-6 border-t border-[#ebe6dc]/10 pt-5">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#c9a255] uppercase">
                  Figuras Centrais
                </p>
                <p className="mt-2 text-sm text-[#d4cdc0]">
                  {activeEra.keyFigures.join(' · ')}
                </p>
              </div>

              {activeEra.relatedDragonId && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ kind: 'dragon', id: activeEra.relatedDragonId! })
                  }
                  className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-sm border border-[#c9a255]/50 px-5 py-2 text-xs font-semibold tracking-[0.14em] text-[#f3e4be] uppercase transition-colors hover:bg-[#c9a255] hover:text-[#09080c] cursor-pointer"
                >
                  Abrir ficha relacionada
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
