import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, FileText, Pause, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ANCIENT_WAR_ART,
  AZRAK_BOSS_ART,
  DRAGONS,
  HEROES,
  HERO_KEY_ART,
} from '../data/darkoria';
import { SafeImage } from './SafeImage';

const REEL_SCENES = [
  {
    chapter: 'Ato I',
    timecode: '00:00 – 00:18',
    title: 'O Antigo Reino',
    direction: 'Plano aéreo lento sobre Darkoria iluminada por raios dourados rompendo tempestades.',
    caption:
      'Há dez mil anos, cinco dragões ancestrais mantinham o equilíbrio de Darkoria entre fogo, gelo, sombra, natureza e luz.',
    image: HERO_KEY_ART,
  },
  {
    chapter: 'Ato II',
    timecode: '00:18 – 00:36',
    title: 'A Guerra Contra Azrak',
    direction: 'Corte dramático para a fenda roxa se abrindo sobre ruínas góticas enquanto Azrak avança.',
    caption:
      'Da dimensão proibida surgiu Azrak, o Devorador de Almas, faminto pela energia vital de todo o mundo.',
    image: AZRAK_BOSS_ART,
  },
  {
    chapter: 'Ato III',
    timecode: '00:36 – 00:58',
    title: 'O Sacrifício dos Cinco Dragões',
    direction: 'Os cinco dragões convergem no céu liberando seus feixes elementais em um selo dourado.',
    caption:
      'Para aprisionar Azrak, Ignar, Glacius, Noxar, Sylvara e Aetherion sacrificaram seus próprios poderes.',
    image: ANCIENT_WAR_ART,
  },
  {
    chapter: 'Ato IV',
    timecode: '00:58 – 01:14',
    title: 'Os Cinco Ovos Perdidos',
    direction: 'Montagem rápida das cinco regiões onde os ovos repousam ocultos entre gelo, magma e raízes.',
    caption:
      'A explosão mágica espalhou seus cinco ovos por regiões distintas. As lendas adormeceram sob a poeira das eras.',
    image: DRAGONS[1].image,
  },
  {
    chapter: 'Ato V',
    timecode: '01:14 – 01:30',
    title: 'Os Heróis',
    direction: 'Retratos em chiaroscuro de Kael, Morvan, Lunara, Ryker e Theron avançando contra o avanço da névoa.',
    caption:
      'Diante do selo enfraquecido, Kael, Morvan, Lunara, Ryker e Theron erguem-se contra as forças que retornam das sombras.',
    image: HEROES[0].image,
  },
  {
    chapter: 'Ato VI',
    timecode: '01:30 – 01:48',
    title: 'O Despertar dos Dragões',
    direction: 'Planos majestosos de Aetherion e dos irmãos elementais alçando voo sobre as nuvens.',
    caption:
      'Encontre os cinco ovos perdidos, cumpra o ritual de cada bioma e traga os guardiões ancestrais de volta.',
    image: DRAGONS[4].image,
  },
  {
    chapter: 'Ato VII',
    timecode: '01:48 – 02:05',
    title: 'O Chamado Para a Aventura',
    direction: 'Fundo preto com o emblema dourado DARKORIA e brasas subindo em câmera lenta.',
    caption:
      'A escuridão avança mais uma vez. O destino de Darkoria agora depende de você.',
    image: DRAGONS[0].image,
  },
];

export function TrailerReel() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [showScript, setShowScript] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % REEL_SCENES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const current = REEL_SCENES[index];

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + REEL_SCENES.length) % REEL_SCENES.length);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % REEL_SCENES.length);
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-sm border border-[#e08a2e]/20 bg-zinc-950">
      {/* Clean unobstructed image on top */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#05070d]">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <SafeImage
              src={current.image}
              alt={current.title}
              fallbackTitle={current.title}
              className="h-full w-full object-cover object-top animate-ken-burns"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Text block below image */}
      <div className="border-t border-[#e08a2e]/15 bg-zinc-950 p-5 sm:p-7 md:p-8">
        <p className="text-xs font-medium tracking-[0.18em] text-[#f2b25c] uppercase">
          {current.chapter} <span aria-hidden="true">·</span> {current.timecode}{' '}
          <span aria-hidden="true">·</span> Trailer Oficial (Conceito)
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4] sm:text-3xl">
          {current.title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#d9d2c5] sm:text-base">
          {current.caption}
        </p>
      </div>

      {/* Controls bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#ece5d8]/10 bg-[#0a0e18] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#e08a2e]/35 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#f6d9a8] uppercase transition-colors hover:border-[#e08a2e] hover:bg-[#e08a2e]/10 cursor-pointer whitespace-nowrap shrink-0"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? 'Pausar' : 'Reproduzir'}
          </button>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Cena anterior"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#ece5d8]/15 text-[#d9d2c5] transition-colors hover:border-[#e08a2e]/60 hover:text-[#f6d9a8] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Próxima cena"
            className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#ece5d8]/15 text-[#d9d2c5] transition-colors hover:border-[#e08a2e]/60 hover:text-[#f6d9a8] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setShowScript((prev) => !prev)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#ece5d8]/15 px-3 py-1.5 text-xs font-medium text-[#d4cdc0] transition-colors hover:border-[#e08a2e]/60 hover:text-[#f6d9a8] cursor-pointer whitespace-nowrap"
          >
            <FileText className="h-3.5 w-3.5 text-[#e08a2e]" />
            {showScript ? 'Ocultar roteiro' : 'Ver roteiro completo'}
          </button>
        </div>

        <div className="flex items-center gap-2">
          {REEL_SCENES.map((scene, idx) => (
            <button
              key={scene.title}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Ir para ${scene.chapter}: ${scene.title}`}
              className={`h-1.5 transition-all cursor-pointer ${
                idx === index
                  ? 'w-8 bg-[#e08a2e]'
                  : 'w-2.5 bg-[#ece5d8]/20 hover:bg-[#ece5d8]/45'
              }`}
            />
          ))}
          <span className="ml-2 font-mono text-xs tabular-nums text-[#a9a194]">
            {String(index + 1).padStart(2, '0')}/{String(REEL_SCENES.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Collapsible Official Cinematic Script */}
      <AnimatePresence>
        {showScript && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-[#e08a2e]/15 bg-[#070a12]"
          >
            <div className="p-5 sm:p-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#e08a2e] uppercase">
                Roteiro Cinematográfico Oficial · 7 Atos (2m05s)
              </p>
              <div className="mt-4 divide-y divide-[#ece5d8]/8">
                {REEL_SCENES.map((scene, idx) => (
                  <button
                    key={scene.chapter}
                    type="button"
                    onClick={() => setIndex(idx)}
                    className={`flex w-full flex-col gap-1 py-3.5 text-left transition-colors sm:flex-row sm:items-start sm:gap-6 cursor-pointer ${
                      idx === index ? 'text-[#f5efe4]' : 'text-[#bdb5a7] hover:text-[#ece5d8]'
                    }`}
                  >
                    <span className="font-mono text-xs text-[#e08a2e] tabular-nums sm:w-28 sm:shrink-0">
                      {scene.timecode}
                    </span>
                    <div className="flex-1">
                      <p className="font-display text-sm font-semibold">
                        {scene.chapter}: {scene.title}
                      </p>
                      <p className="mt-1 text-xs text-[#9c9487]">
                        Direção visual: {scene.direction}
                      </p>
                      <p className="mt-1 text-xs italic text-[#d4cdc0]">
                        Narração: “{scene.caption}”
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
