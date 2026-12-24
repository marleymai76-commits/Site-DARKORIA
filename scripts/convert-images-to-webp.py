#!/usr/bin/env python3
"""Converte as imagens JPG do site DARKORIA para WebP redimensionado.

Motivo: as artes em `src/assets/images/` somam ~12 MB (JPG grandes), mas são
exibidas em cards, galeria e fundos de tela. Em WebP (qualidade 80) com o
maior lado limitado, cada imagem cai para uma fração do tamanho sem perda
visível no tamanho exibido — o mesmo processo já aplicado ao jogo.

Uso:
    pip install Pillow
    python3 scripts/convert-images-to-webp.py           # gera os .webp ao lado dos .jpg
    python3 scripts/convert-images-to-webp.py --apply   # gera, troca as referências
                                                        # .jpg -> .webp em src/ e
                                                        # remove os JPGs convertidos

O `--apply` também troca a og:image/twitter:image do index.html para o
.webp gerado (URL absoluta), no mesmo commit em que os JPGs somem —
antes disso o index.html continua no JPG, que ainda existe no repo.
As referências em src/ já apontam para .webp e o SafeImage cai para o
.jpg enquanto a conversão não roda, então o site funciona nos dois
estados.

Regras de tamanho (maior lado):
    artes panorâmicas/fundos (hero_*, scene_*, world_*): 1376px
    retratos/figuras (dragon_*, hero_<nome>_*, boss_*):  1024px
"""

import argparse
import os
import re
import sys

try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow não instalado. Rode: pip install Pillow")

QUALITY = 80
WIDE_MAX = 1376
PORTRAIT_MAX = 1024
IMAGES_DIR = os.path.join("src", "assets", "images")
WIDE_PREFIXES = ("hero_darkoria", "scene_", "world_")


def max_side_for(filename: str) -> int:
    if filename.startswith(WIDE_PREFIXES):
        return WIDE_MAX
    return PORTRAIT_MAX


def convert(src_path: str, out_path: str) -> tuple[int, int]:
    with Image.open(src_path) as im:
        im = im.convert("RGB")
        limit = max_side_for(os.path.basename(src_path))
        im.thumbnail((limit, limit), Image.LANCZOS)
        im.save(out_path, "WEBP", quality=QUALITY, method=6)
    return os.path.getsize(src_path), os.path.getsize(out_path)


def apply_references(converted: list[str]) -> int:
    """Troca `.jpg` -> `.webp` nas referências dentro de src/ (ts/tsx/css)."""
    changed = 0
    names = [os.path.splitext(os.path.basename(p))[0] for p in converted]
    pattern = re.compile("(" + "|".join(re.escape(n) for n in names) + r")\.jpg")
    for root, _dirs, files in os.walk("src"):
        for name in files:
            if not name.endswith((".ts", ".tsx", ".css")):
                continue
            path = os.path.join(root, name)
            with open(path, encoding="utf-8") as fh:
                text = fh.read()
            new_text, count = pattern.subn(r"\1.webp", text)
            if count:
                with open(path, "w", encoding="utf-8") as fh:
                    fh.write(new_text)
                changed += count
    return changed


SITE_ORIGIN = "https://site-darkoria.vercel.app"


def apply_index_html(converted: list[str]) -> int:
    """og:image/twitter:image -> .webp absoluto (scrapers exigem URL cheia)."""
    if not os.path.isfile("index.html"):
        return 0
    with open("index.html", encoding="utf-8") as fh:
        text = fh.read()
    changed = 0
    for path in converted:
        name = os.path.splitext(os.path.basename(path))[0]
        old = f"/src/assets/images/{name}.jpg"
        new = f"{SITE_ORIGIN}/src/assets/images/{name}.webp"
        if old in text:
            text = text.replace(old, new)
            changed += 1
    if changed:
        with open("index.html", "w", encoding="utf-8") as fh:
            fh.write(text)
    return changed


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--apply",
        action="store_true",
        help="troca as referências em src/ e remove os JPGs convertidos",
    )
    args = parser.parse_args()

    if not os.path.isdir(IMAGES_DIR):
        sys.exit(f"Diretório não encontrado: {IMAGES_DIR} (rode a partir da raiz do repo)")

    jpgs = sorted(
        os.path.join(IMAGES_DIR, f)
        for f in os.listdir(IMAGES_DIR)
        if f.lower().endswith((".jpg", ".jpeg"))
    )
    if not jpgs:
        print("Nenhum JPG em", IMAGES_DIR, "— nada a fazer.")
        return

    total_before = total_after = 0
    for jpg in jpgs:
        webp = os.path.splitext(jpg)[0] + ".webp"
        before, after = convert(jpg, webp)
        total_before += before
        total_after += after
        print(f"{os.path.basename(jpg)}: {before // 1024} KB -> {after // 1024} KB")

    print(
        f"\n{len(jpgs)} imagens: {total_before / 1e6:.1f} MB -> "
        f"{total_after / 1e6:.1f} MB ({100 - total_after * 100 // total_before}% menor)"
    )

    if args.apply:
        refs = apply_references(jpgs)
        refs += apply_index_html(jpgs)
        for jpg in jpgs:
            os.remove(jpg)
        print(f"Referências atualizadas: {refs}; JPGs removidos: {len(jpgs)}")
    else:
        print("Rode com --apply para trocar as referências e remover os JPGs.")


if __name__ == "__main__":
    main()
