#!/bin/bash
# À lancer une fois dans le dossier de travail (copie de kit/)
set -e
pip install -q --break-system-packages sherpa-onnx soundfile scipy playwright pillow 2>&1 | grep -i "^error" || true
npm i --silent three@0.188.0 esbuild@0.28.2 @fontsource-variable/archivo >/dev/null 2>&1
B=https://github.com/k2-fsa/sherpa-onnx/releases/download
[ -d tts ] || { curl -sSL $B/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 | tar xj; mv sherpa-onnx-supertonic-3-tts-int8-2026-05-11 tts; }
[ -d asr ] || { mkdir asr; curl -sSL $B/asr-models/sherpa-onnx-whisper-small.tar.bz2 | tar xj -C asr; }
which google-chrome ffmpeg node >/dev/null && echo "prêt"
