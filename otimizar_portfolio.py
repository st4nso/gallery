"""
Otimiza as imagens do site STANSO.

Rode depois de colocar fotos novas em public/images e de citar elas
em src/data/projects.ts (pode citar com .jpg, .png ou .tif mesmo):

    python otimizar_portfolio.py

O que ele faz:

1. Converte toda imagem .jpg / .jpeg / .png / .tif de public/images
   para .webp (até 2400 px no lado maior; 3200 px se for bem panorâmica),
   com as cores convertidas para sRGB. Atualiza os caminhos no código
   (src/) e apaga o arquivo original.
2. Gera a miniatura leve de cada projeto para o CAMPO
   (public/images/_campo/<slug>.webp).
3. Gera a imagem de prévia de link de cada projeto, usada no WhatsApp,
   Instagram etc. (public/og/<slug>.jpg, 1200 x 630).
4. Atualiza a tabela de tamanhos das imagens (src/data/image-sizes.json).

Precisa do Pillow:  pip install pillow
"""

import io
import json
import re
from pathlib import Path

from PIL import Image, ImageCms, ImageOps

Image.MAX_IMAGE_PIXELS = None

RAIZ = Path(__file__).resolve().parent
PUBLIC = RAIZ / "public"
IMAGENS = PUBLIC / "images"
SRC = RAIZ / "src"

LADO_MAXIMO = 2400
LADO_MAXIMO_PANORAMICA = 3200
QUALIDADE_FOTO = 82
QUALIDADE_PNG = 88

EXTENSOES = (".jpg", ".jpeg", ".png", ".tif", ".tiff")

# Prévia de link escolhida à mão (quando a capa do projeto não funciona bem em 1200x630)
PREVIA_PREFERIDA = {
    "scroll": "/images/scroll/publicacao/capa-scroll.webp",
    "im-so-proud-of-u": "/images/kweller/foto kira.webp",
}
SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB"))


def arquivos_de_codigo():
    return [
        p for p in SRC.rglob("*")
        if p.is_file() and p.suffix in (".ts", ".astro", ".js", ".mjs")
    ]


def para_srgb(foto):
    icc = foto.info.get("icc_profile")
    alfa = foto.mode in ("RGBA", "LA") or (
        foto.mode == "P" and "transparency" in foto.info
    )
    modo = "RGBA" if alfa else "RGB"

    if icc:
        try:
            perfil = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            if "srgb" not in ImageCms.getProfileDescription(perfil).lower():
                return ImageCms.profileToProfile(
                    foto.convert(modo), perfil, SRGB, outputMode=modo
                )
        except Exception:
            pass

    foto = foto.convert(modo)

    if modo == "RGBA" and foto.getchannel("A").getextrema() == (255, 255):
        foto = foto.convert("RGB")

    return foto


def converter_para_webp():
    codigo = {p: p.read_text(encoding="utf-8") for p in arquivos_de_codigo()}
    trocas = {}

    for caminho in sorted(IMAGENS.rglob("*")):
        if not caminho.is_file() or caminho.suffix.lower() not in EXTENSOES:
            continue
        if "_campo" in caminho.parts:
            continue

        destino = caminho.with_suffix(".webp")
        if destino.exists():
            destino = caminho.with_name(
                f"{caminho.stem}-{caminho.suffix[1:].lower()}.webp"
            )

        with Image.open(caminho) as original:
            foto = para_srgb(ImageOps.exif_transpose(original))

        largura, altura = foto.size
        proporcao = max(largura, altura) / min(largura, altura)
        limite = LADO_MAXIMO_PANORAMICA if proporcao > 2.2 else LADO_MAXIMO
        foto.thumbnail((limite, limite), Image.Resampling.LANCZOS)

        qualidade = QUALIDADE_PNG if caminho.suffix.lower() == ".png" else QUALIDADE_FOTO
        foto.save(destino, "WEBP", quality=qualidade, method=6)

        antigo = "/" + caminho.relative_to(PUBLIC).as_posix()
        novo = "/" + destino.relative_to(PUBLIC).as_posix()
        trocas[antigo] = novo

        antes = caminho.stat().st_size // 1024
        depois = destino.stat().st_size // 1024
        print(f"  {antigo}  {antes} KB -> {depois} KB")
        caminho.unlink()

    for arquivo, texto in codigo.items():
        novo_texto = texto
        for antigo, novo in trocas.items():
            for aspas in ("'", '"', "`"):
                novo_texto = novo_texto.replace(aspas + antigo + aspas, aspas + novo + aspas)
        if novo_texto != texto:
            arquivo.write_text(novo_texto, encoding="utf-8")
            print(f"  caminhos atualizados em {arquivo.relative_to(RAIZ)}")

    print(f"{len(trocas)} imagem(ns) convertida(s) para WebP.")


def projetos():
    """Lê slug, hero, fieldImage e a primeira foto da galeria de cada projeto."""
    texto = (SRC / "data" / "projects.ts").read_text(encoding="utf-8")
    texto = texto[texto.index("export const projects"):]
    blocos = re.split(r"\n  \{\n", texto)[1:]
    lista = []

    for bloco in blocos:
        def valor(chave):
            m = re.search(chave + r":\s*\n?\s*'([^']*)'", bloco)
            return m.group(1) if m else None

        slug = valor("slug")
        if not slug:
            continue

        galeria = re.search(r"gallery:\s*\[\s*'([^']+)'", bloco)
        primeira = galeria.group(1) if galeria else None
        aleatorio = re.search(r"randomHero:\s*true", bloco) is not None

        lista.append({
            "slug": slug,
            "capa_campo": primeira if aleatorio else (valor("fieldImage") or valor("hero") or primeira),
            "previa": valor("hero") or valor("fieldImage") or primeira,
        })

    return lista


def abrir(caminho_site):
    if not caminho_site or not caminho_site.startswith("/"):
        return None
    arquivo = PUBLIC / caminho_site.lstrip("/")
    if not arquivo.exists():
        return None
    with Image.open(arquivo) as foto:
        return foto.convert("RGB")


def gerar_miniaturas_e_previas():
    (IMAGENS / "_campo").mkdir(exist_ok=True)
    (PUBLIC / "og").mkdir(exist_ok=True)

    for projeto in projetos():
        slug = projeto["slug"]

        foto = abrir(projeto["capa_campo"])
        if foto:
            foto.thumbnail((1000, 1000), Image.Resampling.LANCZOS)
            foto.save(IMAGENS / "_campo" / f"{slug}.webp", "WEBP", quality=80, method=6)

        foto = abrir(PREVIA_PREFERIDA.get(slug, projeto["previa"]))
        if foto:
            previa = ImageOps.fit(foto, (1200, 630), Image.Resampling.LANCZOS, centering=(0.5, 0.32))
            previa.save(PUBLIC / "og" / f"{slug}.jpg", "JPEG", quality=82, optimize=True, progressive=True)

    print("Miniaturas do CAMPO e prévias de link atualizadas.")


def atualizar_tamanhos():
    tabela = {}
    for caminho in IMAGENS.rglob("*"):
        if caminho.is_file() and caminho.suffix.lower() in (".webp", ".jpg", ".jpeg", ".png", ".gif"):
            with Image.open(caminho) as foto:
                tabela["/" + caminho.relative_to(PUBLIC).as_posix()] = list(foto.size)

    destino = SRC / "data" / "image-sizes.json"
    destino.write_text(
        json.dumps(tabela, ensure_ascii=False, separators=(",", ":"), sort_keys=True),
        encoding="utf-8",
    )
    print(f"Tabela de tamanhos atualizada ({len(tabela)} imagens).")


if __name__ == "__main__":
    converter_para_webp()
    gerar_miniaturas_e_previas()
    atualizar_tamanhos()
