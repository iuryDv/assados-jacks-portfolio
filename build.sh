#!/usr/bin/env bash

# ===================================================
# ASSADOS JACK'S
# Build de distribuição estática
# ===================================================

set -euo pipefail

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"

# Lista explícita de arquivos autorizados

files=(
    "_headers"
    "index.html"
    "favicon.ico"
    "manifest.json"
    "robots.txt"
    "LICENSE"
    "CREDITS.md"

    "css/style.css"
    "css/responsive.css"
    "js/script.js"

    "assets/icons/icon-192.png"
    "assets/icons/icon-512.png"

    "assets/img/clientes/cliente1.webp"
    "assets/img/clientes/cliente2.webp"
    "assets/img/clientes/cliente3.webp"

    "assets/img/cortes/costela.webp"
    "assets/img/cortes/fraldinha.webp"
    "assets/img/cortes/picanha.webp"

    "assets/img/galeria/galeria1.webp"
    "assets/img/galeria/galeria2.webp"
    "assets/img/galeria/galeria4.webp"
    "assets/img/galeria/galeria5.webp"
    "assets/img/galeria/kit-churrasco.webp"
    "assets/img/galeria/linguica.webp"

    "assets/img/hero/poster.webp"
    "assets/img/og-image.jpg"
    "assets/img/sobre/sobre.webp"

    "assets/videos/churrasco-otimizado.mp4"

        "assets/fonts/cinzel/cinzel-700.woff2"
    "assets/fonts/cinzel/OFL.txt"

    "assets/fonts/poppins/poppins-400.woff2"
    "assets/fonts/poppins/poppins-500.woff2"
    "assets/fonts/poppins/poppins-600.woff2"
    "assets/fonts/poppins/poppins-700.woff2"
    "assets/fonts/poppins/OFL.txt"
)

# Validar a existência dos arquivos

for file in "${files[@]}"; do
    if [[ ! -f "$file" ]]; then
        echo "ERRO: Arquivo ausente: $file" >&2
        exit 1
    fi
done

# Recriar a pasta de distribuição

rm -rf -- dist
mkdir -p dist

# Copiar somente os arquivos autorizados

for file in "${files[@]}"; do
    mkdir -p "dist/$(dirname -- "$file")"
    cp -- "$file" "dist/$file"
done

echo "========================================"
echo "ASSADOS JACK'S - BUILD CONCLUIDO"
echo "Arquivos copiados: ${#files[@]}"
echo "Diretorio de distribuicao: dist/"
echo "========================================"