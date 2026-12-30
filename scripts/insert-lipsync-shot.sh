#!/bin/bash
# v3: 8.0초부터 시작하는 베이지색 옷 인물 장면을, 새 대사에 입 모양을 맞춘 장면
# (Higgsfield Intone 결과, public/videos/saju-v3-lipsync-shot.mp4)으로 바꿔 끼운다.
# 장면 끝(12.24~12.56초)은 원본의 화면 전환에 자연스럽게 이어지도록 서서히 원본으로 돌아온다.
set -e
cd "$(dirname "$0")/../public/videos"
ffmpeg -v error -y -i saju-main-v2-clean.mp4 -i saju-v3-lipsync-shot.mp4 -filter_complex \
"[1:v]fps=25,scale=1920:1080,format=yuva420p,fade=t=in:st=0:d=0.08:alpha=1,fade=t=out:st=4.24:d=0.32:alpha=1,setpts=PTS+8.0/TB[l];\
[0:v][l]overlay=enable='between(t,8.0,12.56)':eof_action=pass,format=yuv420p[v]" \
-map "[v]" -an -c:v libx264 -crf 14 -preset slow -r 25 saju-main-v3-clean.mp4
