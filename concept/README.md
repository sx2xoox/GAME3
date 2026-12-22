# 콘셉트 시안

캐릭터 6종과 배경 4종의 화풍 확인용 그림. 결과물은 `out/`에 있다.

- `characters.mjs`, `backgrounds.mjs`: 그림 원본(코드로 그린 SVG)
- `render.mjs`: SVG/PNG 출력. Playwright 필요
- 간판 글꼴: Black Han Sans, Noto Serif HK 900. `FONTCSS`에 fontsource CSS 경로를 쉼표로 넘긴다. 없으면 기본 글꼴로 나온다.

## pixel/

같은 소재의 도트 버전. 320×180 화면, 캐릭터 높이 약 60px. `python3 build.py <Galmuri11.ttf>`로 출력한다(Pillow, Galmuri 글꼴 필요).
