import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

// Vídeo principal aprovado pelo dono (2026-12-30): 3 partes de movimento
// real em sequência, substituindo o reel de imagens estáticas.
// As partes viajam em base64 (public/videos/*.mp4.b64) e são decodificadas
// no navegador, para o pacote sair num deploy só.
const PARTS = [1, 2, 3].map((n) => `/videos/video-principal-parte${n}.mp4.b64`);
const TITLES = [
  'Cinco heróis. Cinco dragões lendários.',
  'Ache o ovo, choque, cresça junto e voe montado.',
  'Jogue grátis no celular, sem baixar nada.',
];

async function loadPart(url: string): Promise<string> {
  const text = await (await fetch(url)).text();
  const bin = atob(text.replace(/\s+/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: 'video/mp4' }));
}

export function TrailerReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [urls, setUrls] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    let alive = true;
    // Parte 1 primeiro: comeca a tocar sem esperar baixar as tres (4 MB).
    loadPart(PARTS[0])
      .then((first) => {
        if (alive) setUrls([first]);
        return Promise.all(PARTS.slice(1).map(loadPart));
      })
      .then((rest) => {
        if (alive && rest) setUrls((prev) => [prev[0], ...rest]);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !urls[index]) return;
    video.src = urls[index];
    video.muted = muted;
    if (playing) void video.play().catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urls, index]);

  const onEnded = useCallback(() => {
    setIndex((prev) => (prev + 1) % PARTS.length);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) video.pause();
    else void video.play().catch(() => undefined);
    setPlaying(!playing);
  };

  const toggleMuted = () => {
    const video = videoRef.current;
    const next = !muted;
    setMuted(next);
    if (video) {
      video.muted = next;
      if (!next) void video.play().catch(() => undefined);
    }
  };

  return (
    <div
      data-video="video-principal-topo"
      className="flex flex-col overflow-hidden rounded-sm border border-[#c9a255]/20 bg-zinc-950"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#060508]">
        {urls.length === 0 && (
          <p className="absolute inset-0 flex items-center justify-center text-sm tracking-[0.18em] text-[#e2c583] uppercase">
            Carregando o trailer…
          </p>
        )}
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={onEnded}
          aria-label="Vídeo principal do DARKORIA"
        />
      </div>
      <div className="border-t border-[#c9a255]/15 bg-zinc-950 p-5 sm:p-7 md:p-8">
        <p className="text-xs font-medium tracking-[0.18em] text-[#e2c583] uppercase">
          Parte {index + 1} de {PARTS.length} · Trailer Oficial
        </p>
        <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4] sm:text-3xl">
          {TITLES[index]}
        </h3>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t border-[#ebe6dc]/10 bg-[#0c0b10] px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#c9a255]/35 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#f3e4be] uppercase transition-colors hover:border-[#c9a255] hover:bg-[#c9a255]/10 cursor-pointer"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          {playing ? 'Pausar' : 'Reproduzir'}
        </button>
        <button
          type="button"
          onClick={toggleMuted}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#c9a255]/35 px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#f3e4be] uppercase transition-colors hover:border-[#c9a255] hover:bg-[#c9a255]/10 cursor-pointer"
        >
          {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          {muted ? 'Ouvir narração' : 'Silenciar'}
        </button>
        <div className="ml-auto flex items-center gap-2">
          {PARTS.map((part, idx) => (
            <button
              key={part}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Ir para a parte ${idx + 1}`}
              className={`h-1.5 transition-all cursor-pointer ${
                idx === index ? 'w-8 bg-[#c9a255]' : 'w-2.5 bg-[#ebe6dc]/20 hover:bg-[#ebe6dc]/45'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
