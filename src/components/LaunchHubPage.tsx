import {
  ArrowLeft,
  Check,
  ExternalLink,
  Megaphone,
  MessageSquare,
  Share2,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { GAME_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, ITCH_URL } from '../data/darkoria';

export type HubTab = 'noticias' | 'comunidade' | 'versoes';

type NewsCategory =
  | 'Todas'
  | 'Atualizações'
  | 'Novidades'
  | 'Eventos'
  | 'Personagens'
  | 'Dragões'
  | 'Correções';

interface NewsPost {
  id: string;
  date: string;
  category: Exclude<NewsCategory, 'Todas'>;
  title: string;
  summary: string;
  body: string;
  status: 'Publicado' | 'Planejado';
}

const NEWS_POSTS: NewsPost[] = [
  {
    id: 'fase-4-lancamento',
    date: 'Dezembro 2026',
    category: 'Atualizações',
    title: 'Portal Oficial preparado para receber novos jogadores',
    summary:
      'A Central de Notícias, o roteiro completo do trailer oficial e o registro de versões agora fazem parte do site.',
    body: 'Com a conclusão das quatro fases do portal oficial, DARKORIA passa a oferecer ponto central de consulta para mitologia, fichas de personagens, dragões, mapa das 25 localidades e Whitepaper em PDF.',
    status: 'Publicado',
  },
  {
    id: 'dragoes-enciclopedia',
    date: 'Dezembro 2026',
    category: 'Dragões',
    title: 'Enciclopédia dos Cinco Dragões Ancestrais disponível',
    summary:
      'Ignar, Glacius, Noxar, Sylvara e Aetherion agora possuem páginas individuais completas.',
    body: 'Cada ficha reúne história de origem, personalidade, poderes elementais, habilidades especiais, região onde o ovo foi perdido, ritual de incubação, nascimento e linha evolutiva.',
    status: 'Publicado',
  },
  {
    id: 'herois-fichas',
    date: 'Dezembro 2026',
    category: 'Personagens',
    title: 'Galeria oficial com retratos exclusivos de Kael, Morvan, Lunara, Ryker e Theron',
    summary:
      'Os cinco heróis jogáveis oficiais ganham artes dedicadas e dossiês de origem, habilidades e equipamentos.',
    body: 'As fichas separam claramente as informações oficiais do universo e os elementos narrativos expandidos, mantendo transparência até a sincronização direta com novos builds do jogo.',
    status: 'Publicado',
  },
  {
    id: 'evento-selo',
    date: 'Pendente de data',
    category: 'Eventos',
    title: 'Evento da Comunidade: Abertura do Grande Selo',
    summary:
      'Proposta de evento comemorativo para reunir jogadores na exploração inicial das regiões.',
    body: 'Formato, datas e recompensas serão anunciados nos canais oficiais assim que o calendário de lançamento for confirmado.',
    status: 'Planejado',
  },
  {
    id: 'otimizacao-android',
    date: 'Dezembro 2026',
    category: 'Correções',
    title: 'Melhorias de desempenho e leitura em celulares Android',
    summary:
      'Ajustes de carregamento tardio de imagens, decodificação assíncrona e alvos de toque em telas menores.',
    body: 'As galerias, o mapa interativo e o leitor do Whitepaper foram otimizados para navegação fluida em dispositivos móveis sem sacrificar a identidade visual.',
    status: 'Publicado',
  },
  {
    id: 'novos-capitulos',
    date: 'Próximas atualizações',
    category: 'Novidades',
    title: 'Expansão do bestiário e captura de cenas reais do jogo',
    summary:
      'Espaço reservado para capturas oficiais de gameplay diretamente do build ativo.',
    body: 'Assim que as imagens e dados numéricos do repositório do jogo forem disponibilizados, esta central será atualizada com novidades verificadas.',
    status: 'Planejado',
  },
];

interface PatchRelease {
  version: string;
  date: string;
  title: string;
  scope: 'Portal Oficial' | 'Roteiro do Jogo';
  novidades: string[];
  melhorias: string[];
  correcoes: string[];
}

const PATCH_RELEASES: PatchRelease[] = [
  {
    version: 'v4.0 — Portal',
    date: 'Dezembro 2026',
    title: 'Preparação para Lançamento Público',
    scope: 'Portal Oficial',
    novidades: [
      'Roteiro cinematográfico completo do Trailer Oficial em 7 atos.',
      'Central de Notícias com filtros por categoria e leitor de artigos.',
      'Área de Comunidade Oficial sem links fictícios.',
      'Página de Versões e Histórico de Atualizações.',
    ],
    melhorias: [
      'Metadados OpenGraph e Twitter Card com imagem oficial de compartilhamento.',
      'Decodificação assíncrona de imagens (decoding="async") para dispositivos Android.',
    ],
    correcoes: [
      'Padronização de acessibilidade em controles móveis e modais.',
    ],
  },
  {
    version: 'v3.0 — Portal',
    date: 'Dezembro 2026',
    title: 'Enciclopédia Oficial e Whitepaper Definitivo',
    scope: 'Portal Oficial',
    novidades: [
      'Cronologia Oficial interativa com 7 marcos históricos.',
      'Fichas clicáveis para todos os 25 mapas do Atlas Ancestral.',
      'Galeria Cinematográfica ampliada com 14 artes exclusivas e filtros.',
      'PDF Definitivo com capa, sumário, 14 capítulos e 3 apêndices.',
    ],
    melhorias: [
      'Identificação transparente de conteúdos pendentes de confirmação no build ativo.',
    ],
    correcoes: [
      'Restauração e validação dos estados do mapa interativo.',
    ],
  },
  {
    version: 'v2.0 — Portal',
    date: 'Dezembro 2026',
    title: 'Experiência Cinematográfica e Artes Exclusivas',
    scope: 'Portal Oficial',
    novidades: [
      'Mural oficial da Guerra Ancestral e destaque de Azrak, o Devorador de Almas.',
      'Retratos exclusivos de Kael, Morvan, Lunara, Ryker e Theron.',
      'Mapa ilustrado pintado de Darkoria com marcadores interativos.',
      'Cards cinematográficos individuais dos Cinco Ovos Perdidos.',
    ],
    melhorias: [
      'Animações suaves durante a rolagem respeitando redução de movimento.',
    ],
    correcoes: [
      'Preservação integral da primeira tela e do cabeçalho aprovados.',
    ],
  },
  {
    version: 'v1.0 — Portal',
    date: 'Dezembro 2026',
    title: 'Fundação do Universo DARKORIA',
    scope: 'Portal Oficial',
    novidades: [
      'Landing page escura em preto profundo e dourado envelhecido.',
      'Páginas individuais dos cinco dragões ancestrais.',
      'Link direto JOGAR AGORA para darkoria-rpg.vercel.app.',
    ],
    melhorias: [
      'Configuração inicial de SEO e Schema.org VideoGame.',
    ],
    correcoes: ['Nenhuma correção crítica pendente na versão base.'],
  },
];

const UPCOMING_ROADMAP = [
  'Integração oficial do convite do Discord e contas verificadas de redes sociais.',
  'Publicação de capturas de tela reais e vídeo final renderizado do trailer.',
  'Sincronização das estatísticas, habilidades e novos personagens direto do repositório do jogo.',
  'Notas de atualização numéricas (gameplay, balanceamento e correções) sincronizadas com cada release em darkoria-rpg.vercel.app.',
];

interface LaunchHubPageProps {
  initialTab?: HubTab;
  onBack: () => void;
}

export function LaunchHubPage({ initialTab = 'noticias', onBack }: LaunchHubPageProps) {
  const [tab, setTab] = useState<HubTab>(initialTab);
  const [newsCategory, setNewsCategory] = useState<NewsCategory>('Todas');
  const [copied, setCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.origin : GAME_URL;
  const shareText =
    'Entre em DARKORIA: conheça os cinco dragões ancestrais, explore o mapa das 25 localidades e acompanhe as novidades oficiais.';

  const visibleNews =
    newsCategory === 'Todas'
      ? NEWS_POSTS
      : NEWS_POSTS.filter((p) => p.category === newsCategory);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      <div className="border-b border-[#c9a255]/20 pb-8">
        <button
          type="button"
          onClick={onBack}
          className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#c9a255] uppercase hover:text-[#f3e4be] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </button>

        <p className="text-xs font-medium tracking-[0.2em] text-[#c9a255] uppercase">
          Lançamento Oficial · Central do Jogador
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-[#f5efe4] sm:text-5xl">
          Notícias, Comunidade e Atualizações
        </h1>

        <div className="mt-7 flex flex-wrap gap-2">
          {(
            [
              { id: 'noticias', label: 'Central de Notícias', icon: Megaphone },
              { id: 'comunidade', label: 'Comunidade', icon: MessageSquare },
              { id: 'versoes', label: 'Atualizações e Versões', icon: Wrench },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm border px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#c9a255] bg-[#c9a255] text-[#09080c]'
                    : 'border-[#ebe6dc]/18 bg-[#0c0b10] text-[#d4cdc0] hover:border-[#c9a255]/55 hover:text-[#f3e4be]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: CENTRAL DE NOTÍCIAS */}
      {tab === 'noticias' && (
        <section className="mt-10">
          <div className="flex flex-wrap gap-2">
            {(
              [
                'Todas',
                'Atualizações',
                'Novidades',
                'Eventos',
                'Personagens',
                'Dragões',
                'Correções',
              ] as NewsCategory[]
            ).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setNewsCategory(cat)}
                className={`min-h-[38px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  newsCategory === cat
                    ? 'border-[#c9a255] bg-[#c9a255]/15 text-[#f3e4be]'
                    : 'border-[#ebe6dc]/15 bg-[#0c0b10] text-[#b4ac9f] hover:border-[#c9a255]/45'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleNews.map((post) => (
              <article
                key={post.id}
                className="flex flex-col justify-between rounded-sm border border-[#ebe6dc]/12 bg-[#0d0c12] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-medium tracking-[0.12em] text-[#c9a255] uppercase">
                      {post.category}
                    </span>
                    <span className="text-[#9a9285]">
                      {post.date} <span aria-hidden="true">·</span> {post.status}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-semibold text-[#f5efe4]">
                    {post.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#dfd7c9]">
                    {post.summary}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#b2aa9c]">{post.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* TAB 2: COMUNIDADE */}
      {tab === 'comunidade' && (
        <section className="mt-10 space-y-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
              Canais Oficiais da Comunidade
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#bdb5a7] sm:text-base">
              Para proteger os jogadores contra perfis falsos, exibimos apenas links confirmados.
              Os convites e contas abaixo que ainda não foram informados constam como pendentes de
              definição oficial.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Active Game Link */}
            <div className="flex flex-col justify-between rounded-sm border border-[#c9a255]/50 bg-[#121018] p-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#c9a255] uppercase">
                  Canal Ativo
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4]">
                  Site Oficial do Jogo
                </h3>
                <p className="mt-2 text-sm text-[#c4bcb0]">
                  Acesse o jogo diretamente no navegador pelo endereço oficial.
                </p>
              </div>
              <a
                href={GAME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#c9a255] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase hover:bg-[#e2c583]"
              >
                Abrir jogo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-[#c9a255]/50 bg-[#121018] p-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#c9a255] uppercase">
                  Canal Ativo
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4]">
                  Instagram Oficial
                </h3>
                <p className="mt-2 text-sm text-[#c4bcb0]">
                  Artes, bastidores e avisos rápidos em {INSTAGRAM_HANDLE}. A primeira
                  postagem já está no ar.
                </p>
              </div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#c9a255] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase hover:bg-[#e2c583]"
              >
                Seguir {INSTAGRAM_HANDLE}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-sm border border-[#c9a255]/50 bg-[#121018] p-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#c9a255] uppercase">
                  Canal Ativo
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4]">
                  DARKORIA no itch.io
                </h3>
                <p className="mt-2 text-sm text-[#c4bcb0]">
                  Mais um lugar oficial para conhecer e jogar o DARKORIA:
                  darkoria.itch.io.
                </p>
              </div>
              <a
                href={ITCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-sm bg-[#c9a255] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase hover:bg-[#e2c583]"
              >
                Abrir no itch.io
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {[
              {
                name: 'Servidor Oficial no Discord',
                desc: 'Ponto de encontro para grupos, relatos de bugs e anúncios de atualização.',
              },
              {
                name: 'YouTube Oficial',
                desc: 'Espaço reservado para trailers, prévias de chefes e diários de desenvolvimento.',
              },
              {
                name: 'X (Twitter) Oficial',
                desc: 'Notas rápidas de manutenção, novidades e comunicados em tempo real.',
              },
              {
                name: 'TikTok Oficial',
                desc: 'Clipes curtos cinematográficos dos cinco dragões e dos heróis.',
              },
            ].map((channel) => (
              <div
                key={channel.name}
                className="flex flex-col justify-between rounded-sm border border-[#ebe6dc]/12 bg-[#0d0c12] p-6"
              >
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] text-[#9b9386] uppercase">
                    Aguardando link oficial
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#f5efe4]">
                    {channel.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#b2aa9c]">{channel.desc}</p>
                </div>
                <p className="mt-6 border-t border-[#ebe6dc]/8 pt-3 text-xs text-[#8f877b]">
                  Nenhum endereço externo foi inventado. Insira o link oficial assim que o canal
                  for criado.
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-sm border border-[#c9a255]/20 bg-[#0d0c12] p-6">
            <h3 className="font-display text-lg font-semibold text-[#f3e4be]">
              Divulgar DARKORIA
            </h3>
            <p className="mt-1.5 text-sm text-[#bdb5a7]">
              Compartilhe o portal oficial com amigos e comunidades de RPG:
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#c9a255]/40 px-4 py-2 text-xs font-medium text-[#f3e4be] hover:bg-[#c9a255]/10"
              >
                Compartilhar no WhatsApp
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#c9a255]/40 px-4 py-2 text-xs font-medium text-[#f3e4be] hover:bg-[#c9a255]/10"
              >
                <Share2 className="h-3.5 w-3.5" />
                Compartilhar no X
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-[#ebe6dc]/20 px-4 py-2 text-xs font-medium text-[#ebe6dc] hover:border-[#c9a255] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#4d9b6f]" /> : null}
                {copied ? 'Link copiado' : 'Copiar endereço oficial'}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: ATUALIZAÇÕES E VERSÕES */}
      {tab === 'versoes' && (
        <section className="mt-10 space-y-10">
          <div className="space-y-6">
            {PATCH_RELEASES.map((rel) => (
              <article
                key={rel.version}
                className="rounded-sm border border-[#ebe6dc]/12 bg-[#0d0c12] p-6 sm:p-7"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#ebe6dc]/10 pb-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#c9a255] tabular-nums">
                      {rel.version}
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#f5efe4]">
                      {rel.title}
                    </h2>
                  </div>
                  <span className="text-xs text-[#9c9487]">
                    {rel.date} <span aria-hidden="true">·</span> {rel.scope}
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3 text-sm">
                  <div>
                    <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#e2c583] uppercase">
                      Novidades
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-[#c4bcb0]">
                      {rel.novidades.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c9a255]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#5ea8d4] uppercase">
                      Melhorias
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-[#c4bcb0]">
                      {rel.melhorias.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#5ea8d4]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-display text-xs font-semibold tracking-[0.14em] text-[#4d9b6f] uppercase">
                      Correções
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-[#c4bcb0]">
                      {rel.correcoes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#4d9b6f]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-sm border border-[#c9a255]/25 bg-[#121018] p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#e2c583] uppercase">
              <Sparkles className="h-4 w-4" />
              Próximas Atualizações Planejadas
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#cfc7b9]">
              {UPCOMING_ROADMAP.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#c9a255]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}
