#!/bin/bash
# ./assembler.sh sortie.mp4   (après rendu.py 0 2 et rendu.py 1 2, et son.py)
set -e
printf "file p0.mp4\nfile p1.mp4\n" > l.txt
ffmpeg -v error -y -f concat -i l.txt -i mix.wav -c:v copy -af "acompressor=threshold=-18dB:ratio=2.5:attack=5:release=90:makeup=3,loudnorm=I=-13.5:TP=-1.5:LRA=8" -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "$1"
ffmpeg -v error -y -i "$1" -vf "fps=1/1.75,scale=230:-1,tile=9x4" -frames:v 1 fin.png
ffmpeg -v error -y -t 3.2 -i "$1" -vf "fps=2.5,scale=300:-1,tile=8x1" -frames:v 1 debut.png
python3 verifier.py "$1"
