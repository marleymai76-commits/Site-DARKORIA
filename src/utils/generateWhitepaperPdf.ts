import { jsPDF } from 'jspdf';
import { DRAGONS, HEROES, REGIONS, WHITEPAPER_SECTIONS } from '../data/darkoria';

export function downloadOfficialWhitepaperPdf(): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 52;
  const maxWidth = pageWidth - marginX * 2;
  let cursorY = 72;

  const paintDarkPageBackground = () => {
    doc.setFillColor(10, 9, 14);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    doc.setDrawColor(201, 162, 85);
    doc.setLineWidth(0.6);
    doc.line(marginX, 34, pageWidth - marginX, 34);
    doc.line(marginX, pageHeight - 36, pageWidth - marginX, pageHeight - 36);
  };

  const addFooter = (pageNum: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(160, 152, 138);
    doc.text('DARKORIA — Whitepaper Definitivo do Universo', marginX, pageHeight - 20);
    doc.text(`Página ${pageNum}`, pageWidth - marginX, pageHeight - 20, { align: 'right' });
  };

  // Page 1: Cover
  paintDarkPageBackground();
  doc.setTextColor(201, 162, 85);
  doc.setFont('times', 'bold');
  doc.setFontSize(42);
  doc.text('DARKORIA', pageWidth / 2, 226, { align: 'center' });

  doc.setDrawColor(201, 162, 85);
  doc.setLineWidth(1);
  doc.line(pageWidth / 2 - 95, 246, pageWidth / 2 + 95, 246);

  doc.setTextColor(235, 230, 220);
  doc.setFont('times', 'normal');
  doc.setFontSize(17);
  doc.text('WHITEPAPER DEFINITIVO DO UNIVERSO', pageWidth / 2, 286, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(186, 178, 164);
  const coverDesc =
    'Enciclopédia oficial: mitologia, cronologia, fichas dos cinco dragões ancestrais, heróis, mapa das cinco regiões (25 localidades) e visão de futuro do projeto.';
  doc.text(doc.splitTextToSize(coverDesc, 390), pageWidth / 2, 330, { align: 'center' });

  doc.setFontSize(10);
  doc.setTextColor(201, 162, 85);
  doc.text('Jogo oficial: https://darkoria-rpg.netlify.app/', pageWidth / 2, 426, {
    align: 'center',
  });

  doc.setTextColor(150, 143, 132);
  doc.setFontSize(9.5);
  doc.text('Edição Definitiva 2026 · Português (PT-BR)', pageWidth / 2, pageHeight - 78, {
    align: 'center',
  });
  addFooter(1);

  // Page 2: Index (Sumário)
  let pageNumber = 2;
  doc.addPage();
  paintDarkPageBackground();
  cursorY = 70;
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(201, 162, 85);
  doc.text('Sumário', marginX, cursorY);
  cursorY += 28;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  WHITEPAPER_SECTIONS.forEach((sec) => {
    doc.setTextColor(201, 162, 85);
    doc.text(sec.number, marginX, cursorY);
    doc.setTextColor(235, 230, 220);
    doc.text(sec.title, marginX + 26, cursorY);
    doc.setTextColor(155, 146, 132);
    doc.text(sec.status, pageWidth - marginX, cursorY, { align: 'right' });
    cursorY += 22;
  });

  cursorY += 16;
  doc.setDrawColor(95, 82, 56);
  doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
  cursorY += 24;
  doc.setTextColor(201, 162, 85);
  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.text('Apêndices da Enciclopédia', marginX, cursorY);
  cursorY += 20;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(214, 209, 200);
  doc.text('A.  Fichas dos Cinco Dragões Ancestrais (Ignar, Glacius, Noxar, Sylvara e Aetherion)', marginX, cursorY);
  cursorY += 18;
  doc.text('B.  Fichas dos 5 Heróis (Kael, Morvan, Lunara, Ryker e Theron)', marginX, cursorY);
  cursorY += 18;
  doc.text('C.  Catálogo Cartográfico: 5 Regiões e 25 Mapas Oficiais', marginX, cursorY);
  addFooter(pageNumber);

  const startNewPage = () => {
    addFooter(pageNumber);
    doc.addPage();
    pageNumber += 1;
    paintDarkPageBackground();
    cursorY = 64;
  };

  const ensureSpace = (needed: number) => {
    if (cursorY + needed > pageHeight - 62) {
      startNewPage();
    }
  };

  // Chapters
  startNewPage();
  for (const section of WHITEPAPER_SECTIONS) {
    ensureSpace(90);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(201, 162, 85);
    doc.text(`${section.number}.  ${section.status.toUpperCase()}`, marginX, cursorY);
    cursorY += 18;

    doc.setFont('times', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(242, 236, 224);
    doc.text(section.title, marginX, cursorY);
    cursorY += 18;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10.5);
    doc.setTextColor(205, 194, 174);
    const leadLines = doc.splitTextToSize(section.lead, maxWidth);
    doc.text(leadLines, marginX, cursorY);
    cursorY += leadLines.length * 14 + 8;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(214, 209, 200);
    for (const para of section.paragraphs) {
      const lines = doc.splitTextToSize(para, maxWidth);
      ensureSpace(lines.length * 14 + 10);
      doc.text(lines, marginX, cursorY);
      cursorY += lines.length * 14 + 8;
    }

    if (section.bullets) {
      for (const item of section.bullets) {
        const lines = doc.splitTextToSize(`•  ${item}`, maxWidth - 10);
        ensureSpace(lines.length * 14 + 6);
        doc.text(lines, marginX + 6, cursorY);
        cursorY += lines.length * 14 + 4;
      }
      cursorY += 6;
    }

    if (section.table) {
      ensureSpace(40);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(201, 162, 85);
      const colWidth = maxWidth / section.table.headers.length;
      section.table.headers.forEach((h, i) => doc.text(h, marginX + i * colWidth, cursorY));
      cursorY += 8;
      doc.setDrawColor(95, 82, 56);
      doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
      cursorY += 13;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(210, 204, 194);
      for (const row of section.table.rows) {
        const wrapped = row.map((cell) => doc.splitTextToSize(cell, colWidth - 10));
        const maxLines = Math.max(...wrapped.map((c) => c.length));
        ensureSpace(maxLines * 12 + 10);
        wrapped.forEach((cellLines, i) => doc.text(cellLines, marginX + i * colWidth, cursorY));
        cursorY += maxLines * 12 + 8;
      }
      cursorY += 6;
    }

    cursorY += 14;
    doc.setDrawColor(60, 54, 46);
    doc.line(marginX, cursorY - 6, pageWidth - marginX, cursorY - 6);
  }

  // Appendix A: Dragon Sheets
  startNewPage();
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(201, 162, 85);
  doc.text('Apêndice A — Fichas dos Cinco Dragões Ancestrais', marginX, cursorY);
  cursorY += 26;

  for (const dragon of DRAGONS) {
    ensureSpace(120);
    doc.setFont('times', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(242, 236, 224);
    doc.text(`${dragon.name} — ${dragon.element}`, marginX, cursorY);
    cursorY += 14;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(201, 162, 85);
    doc.text(`${dragon.title}  |  Ovo: ${dragon.eggTitle}`, marginX, cursorY);
    cursorY += 14;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(214, 209, 200);
    const originLines = doc.splitTextToSize(dragon.originStory, maxWidth);
    ensureSpace(originLines.length * 13 + 28);
    doc.text(originLines, marginX, cursorY);
    cursorY += originLines.length * 13 + 8;
    const eggLines = doc.splitTextToSize(`Região do ovo: ${dragon.eggRegion}. ${dragon.incubationProcess}`, maxWidth);
    doc.text(eggLines, marginX, cursorY);
    cursorY += eggLines.length * 13 + 16;
  }

  // Appendix B: Hero Sheets
  startNewPage();
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(201, 162, 85);
  doc.text('Apêndice B — Fichas dos Heróis', marginX, cursorY);
  cursorY += 26;

  for (const hero of HEROES) {
    ensureSpace(110);
    doc.setFont('times', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(242, 236, 224);
    doc.text(`${hero.name} — ${hero.title}`, marginX, cursorY);
    cursorY += 14;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9.5);
    doc.setTextColor(201, 162, 85);
    doc.text(`${hero.archetype}  |  Origem: ${hero.origin}`, marginX, cursorY);
    cursorY += 14;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(214, 209, 200);
    const storyLines = doc.splitTextToSize(hero.story, maxWidth);
    doc.text(storyLines, marginX, cursorY);
    cursorY += storyLines.length * 13 + 8;
    const noteLines = doc.splitTextToSize(`Nota: ${hero.canonNote}`, maxWidth);
    doc.setTextColor(168, 160, 146);
    doc.setFontSize(8.5);
    doc.text(noteLines, marginX, cursorY);
    cursorY += noteLines.length * 12 + 16;
  }

  // Appendix C: 25 Maps Directory
  ensureSpace(120);
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(201, 162, 85);
  doc.text('Apêndice C — 5 Regiões e 25 Mapas Oficiais', marginX, cursorY);
  cursorY += 22;

  for (const reg of REGIONS) {
    ensureSpace(95);
    doc.setFont('times', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(242, 236, 224);
    doc.text(`${reg.name} (${reg.element})`, marginX, cursorY);
    cursorY += 14;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(208, 202, 192);
    for (const loc of reg.locations) {
      const line = `•  ${loc.name} [${loc.danger}] — ${loc.description}`;
      const wrapped = doc.splitTextToSize(line, maxWidth - 8);
      ensureSpace(wrapped.length * 12 + 4);
      doc.text(wrapped, marginX + 6, cursorY);
      cursorY += wrapped.length * 12 + 3;
    }
    cursorY += 10;
  }

  addFooter(pageNumber);
  doc.save('DARKORIA-Whitepaper-Oficial.pdf');
}
