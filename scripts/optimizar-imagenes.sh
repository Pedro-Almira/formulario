#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RAW="$ROOT/assets/raw"
OUT="$ROOT/assets/img"

mkdir -p "$OUT"
shopt -s nullglob
files=("$RAW"/*)
if [ ${#files[@]} -eq 0 ]; then
  echo "No hay imágenes en assets/raw. Añade JPG, PNG o WebP originales."
  exit 0
fi

count=0
for file in "${files[@]}"; do
  [[ -f "$file" ]] || continue
  ext="${file##*.}"
  case "${ext,,}" in jpg|jpeg|png|webp) ;;
    *) continue ;;
  esac
  name="$(basename "$file")"
  name="${name%.*}"
  magick "$file" -auto-orient -strip -resize '400x>' -quality 78 "$OUT/${name}-mobile.webp"
  magick "$file" -auto-orient -strip -resize '1000x>' -quality 82 "$OUT/${name}-desktop.webp"
  echo "Optimizada: $name"
  ((count+=1))
done
echo "Proceso terminado. Fotografías procesadas: $count"
