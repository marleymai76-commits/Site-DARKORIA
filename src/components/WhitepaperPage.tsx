import { ArrowLeft, BookOpen, FileDown, Printer } from 'lucide-react';
import { useState } from 'react';
import { WHITEPAPER_SECTIONS, type WhitepaperSection } from '../data/darkoria';
function downloadWhitepaper() {
  void import('../utils/generateWhitepaperPdf').then((m) =>
    m.downloadOfficialWhitepaperPdf()
  );
}

interface WhitepaperPageProps {
  onBack: () => void;
}

type StatusFilter = 'Todos' | WhitepaperSection['status'];

export function WhitepaperPage({ onBack }: WhitepaperPageProps) {
  const [filter, setFilter] = useState<StatusFilter>('Todos');

  const visibleSections =
    filter === 'Todos'
      ? WHITEPAPER_SECTIONS
      : WHITEPAPER_SECTIONS.filter((s) => s.status === filter);

  const filterOptions: StatusFilter[] = [
    'Todos',
    'História Oficial',
    'Base do Jogo',
    'Em Preparação',
    'Visão de Futuro',
  ];

  const getStatusColor = (status: WhitepaperSection['status']) => {
    if (status === 'História Oficial') return '#f2b25c';
    if (status === 'Base do Jogo') return '#5ea8d4';
    if (status === 'Em Preparação') return '#7fd08a';
    return '#9b8bb8';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
      {/* Header & Download Actions */}
      <div className="no-print flex flex-col gap-6 border-b border-[#e08a2e]/20 pb-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <button
            type="button"
            onClick={onBack}
            className="mb-6 inline-flex min-h-[40px] items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#e08a2e] uppercase hover:text-[#f6d9a8] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar ao início
          </button>
          <p className="text-xs font-medium tracking-[0.2em] text-[#e08a2e] uppercase">
            Documento Oficial · Edição 2026
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-[#f5efe4] sm:text-5xl">
            Whitepaper de Darkoria
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#bdb5a7]">
            Guia completo do universo, mitologia, cronologia, regiões, personagens, mecânicas e
            planejamento futuro. Cada capítulo sinaliza claramente o que é cânone oficial, o que
            integra a base atual do jogo e o que pertence ao roteiro futuro.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={downloadWhitepaper}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#e08a2e] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#09080c] uppercase transition-colors hover:bg-[#f2b25c] cursor-pointer whitespace-nowrap"
          >
            <FileDown className="h-4 w-4" />
            Baixar PDF Oficial
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#ece5d8]/20 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#ece5d8] uppercase transition-colors hover:border-[#e08a2e] hover:text-[#f6d9a8] cursor-pointer whitespace-nowrap"
          >
            <Printer className="h-4 w-4" />
            Imprimir
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="no-print mt-8 flex flex-wrap items-center gap-2 border-b border-[#ece5d8]/10 pb-6">
        <span className="mr-2 flex items-center gap-1.5 text-xs text-[#9c9487]">
          <BookOpen className="h-3.5 w-3.5 text-[#e08a2e]" />
          Filtrar por natureza:
        </span>
        {filterOptions.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setFilter(opt)}
            className={`min-h-[44px] rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
              filter === opt
                ? 'border-[#e08a2e] bg-[#e08a2e]/15 text-[#f6d9a8]'
                : 'border-[#ece5d8]/15 bg-[#0a0e18] text-[#b4ac9f] hover:border-[#e08a2e]/45 hover:text-[#ece5d8]'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Two-column editorial layout */}
      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Sticky Table of Contents */}
        <aside className="no-print lg:col-span-3">
          <div className="rounded-sm border border-[#ece5d8]/10 bg-[#080b14] p-5 lg:sticky lg:top-24">
            <h2 className="font-display text-xs font-semibold tracking-[0.18em] text-[#e08a2e] uppercase">
              Índice do Documento
            </h2>
            <nav className="mt-4 flex flex-col gap-1" aria-label="Índice do Whitepaper">
              {visibleSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#wp-${sec.id}`}
                  className="flex items-baseline gap-2.5 py-1.5 text-xs text-[#bcb4a6] transition-colors hover:text-[#f6d9a8]"
                >
                  <span className="font-mono text-[#8e8578] tabular-nums">{sec.number}.</span>
                  <span>{sec.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Sections Content */}
        <main className="space-y-14 lg:col-span-9">
          {visibleSections.map((section) => (
            <section
              key={section.id}
              id={`wp-${section.id}`}
              className="scroll-mt-24 border-b border-[#ece5d8]/10 pb-12 last:border-b-0"
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                <span className="font-mono font-medium text-[#e08a2e] tabular-nums">
                  {section.number}
                </span>
                <span aria-hidden="true" className="text-[#5c564e]">
                  ·
                </span>
                <span
                  className="font-medium tracking-[0.12em] uppercase"
                  style={{ color: getStatusColor(section.status) }}
                >
                  {section.status}
                </span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-semibold text-[#f5efe4] sm:text-3xl">
                {section.title}
              </h2>

              <p className="mt-3 max-w-3xl text-base font-medium leading-relaxed text-[#dfd8cb]">
                {section.lead}
              </p>

              <div className="mt-4 max-w-3xl space-y-4 text-sm leading-relaxed text-[#beb6a8] sm:text-base">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {section.bullets && (
                <ul className="mt-5 max-w-3xl space-y-2.5 text-sm leading-relaxed text-[#cbc3b5]">
                  {section.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#e08a2e]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.table && (
                <div className="mt-6 overflow-x-auto rounded-sm border border-[#ece5d8]/12">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#e08a2e]/25 bg-[#110f17]">
                        {section.table.headers.map((h) => (
                          <th
                            key={h}
                            className="px-4 py-3 font-display text-xs font-semibold tracking-[0.12em] text-[#f2b25c] uppercase"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ece5d8]/8 bg-[#080b14]">
                      {section.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 align-top leading-relaxed ${
                                cIdx === 0
                                  ? 'font-medium text-[#f0e8da] whitespace-nowrap'
                                  : 'text-[#bdb5a7]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}
