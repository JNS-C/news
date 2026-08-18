
---
version: alpha
name: news-search-design
base: Apple-design-analysis (DESIGN_apple.md)
description: 뉴스 검색을 위한 갤러리형 인터페이스. Apple의 단일 액션 블루·풀 필 CTA·17px 본문·SF/Pretendard 타이포 체계를 그대로 가져오되, 제품 사진이 없는 정보 스캔용 화면에 맞게 밀도와 그림자 규칙을 재조정했다. 시스템 전체에 그림자는 0개이며, 파란색은 오직 세 곳(검색 버튼·선택 상태·원문 링크)에만 등장한다.

colors:
  primary: "#0066cc"
  primary-focus: "#0071e3"
  primary-on-dark: "#2997ff"
  ink: "#1d1d1f"
  ink-muted-80: "#333333"
  ink-muted-48: "#7a7a7a"
  on-primary: "#ffffff"
  on-dark: "#ffffff"
  canvas: "#ffffff"
  canvas-parchment: "#f5f5f7"
  surface-pearl: "#fafafc"
  surface-black: "#000000"
  surface-skeleton: "#f0f0f0"
  divider-soft: "#f0f0f0"
  hairline: "#e0e0e0"

typography:
  hero-display:
    fontFamily: "{font.display}"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.28px
  display-lg:
    fontFamily: "{font.display}"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 0
  display-md:
    fontFamily: "{font.text}"
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.47
    letterSpacing: -0.374px
  lead:
    fontFamily: "{font.display}"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.14
    letterSpacing: 0.196px
  tagline:
    fontFamily: "{font.display}"
    fontSize: 21px
    fontWeight: 600
    lineHeight: 1.19
    letterSpacing: 0.231px
  body-strong:
    fontFamily: "{font.text}"
    fontSize: 17px
    fontWeight: 600
    lineHeight: 1.24
    letterSpacing: -0.374px
  body:
    fontFamily: "{font.text}"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.47
    letterSpacing: -0.374px
  body-ko:
    fontFamily: "{font.text}"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: -0.2px
  dense-link:
    fontFamily: "{font.text}"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 2.41
    letterSpacing: 0
  caption:
    fontFamily: "{font.text}"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: -0.224px
  caption-strong:
    fontFamily: "{font.text}"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.29
    letterSpacing: -0.224px
  button-utility:
    fontFamily: "{font.text}"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.29
    letterSpacing: -0.224px
  fine-print:
    fontFamily: "{font.text}"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: -0.12px
  nav-link:
    fontFamily: "{font.text}"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.0
    letterSpacing: -0.12px

font:
  display: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Apple SD Gothic Neo", "Pretendard Variable", Pretendard, system-ui, sans-serif'
  text: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Apple SD Gothic Neo", "Pretendard Variable", Pretendard, system-ui, sans-serif'

rounded:
  none: 0px
  sm: 8px
  md: 11px
  lg: 18px
  pill: 9999px
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 17px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 80px

motion:
  press: "transform: scale(0.95)"
  state-fade: "opacity 200ms ease-out"
  card-enter: "opacity 200ms ease-out, translateY(8px → 0)"
  skeleton-pulse: "opacity 1 → 0.55 → 1, 1.2s ease-in-out infinite"

components:
  app-header:
    backgroundColor: "{colors.surface-black}"
    textColor: "{colors.on-dark}"
    typography: "{typography.nav-link}"
    height: 44px
    rounded: "{rounded.none}"
  search-hero:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.hero-display}"
    rounded: "{rounded.none}"
    padding: 80px 24px
  search-field:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: 12px 20px
    height: 44px
    border: "1px solid rgba(0,0,0,0.08)"
  search-field-focus:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.pill}"
    outline: "2px solid {colors.primary-focus}"
  search-submit:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: 11px 22px
  search-clear:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted-48}"
    rounded: "{rounded.full}"
    size: 44px
  keyword-chip:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 12px 16px
    border: "1px solid {colors.hairline}"
  keyword-chip-selected:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.caption-strong}"
    rounded: "{rounded.pill}"
    padding: 12px 16px
    border: "2px solid {colors.primary-focus}"
  results-toolbar:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    height: 52px
    padding: 0 24px
    backdropFilter: "saturate(180%) blur(20px)"
    opacity: 0.8
  sort-segment:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink-muted-80}"
    typography: "{typography.button-utility}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
    border: "1px solid {colors.hairline}"
  sort-segment-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button-utility}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
  refine-input:
    backgroundColor: "{colors.surface-pearl}"
    textColor: "{colors.ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    padding: 8px 16px
    height: 36px
    border: "1px solid {colors.divider-soft}"
  article-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography: "{typography.tagline}"
    rounded: "{rounded.lg}"
    padding: 24px
    border: "1px solid {colors.hairline}"
    shadow: none
  article-card-active:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    transform: "scale(0.99)"
  article-source-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.caption}"
  skeleton-card:
    backgroundColor: "{colors.canvas}"
    rounded: "{rounded.lg}"
    padding: 24px
    border: "1px solid {colors.hairline}"
    blockColor: "{colors.surface-skeleton}"
  state-panel:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.ink}"
    typography: "{typography.display-md}"
    rounded: "{rounded.none}"
    padding: 80px 24px
  button-secondary-pill:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.body}"
    rounded: "{rounded.pill}"
    padding: 11px 22px
    border: "1px solid {colors.primary}"
  footer:
    backgroundColor: "{colors.canvas-parchment}"
    textColor: "{colors.ink-muted-80}"
    typography: "{typography.fine-print}"
    padding: 64px 24px
---

## Overview

`DESIGN_apple.md`의 설계 언어를 **뉴스 검색이라는 다른 목적**에 이식한 문서입니다.

원본은 제품 사진을 위한 미술관입니다. 한 타일이 한 뷰포트를 차지하고, UI는 뒤로 물러나고, 유일한 그림자가 제품 렌더를 떠받칩니다. 이 프로젝트에는 **제품 사진이 없습니다.** 그러므로 세 가지를 바꿉니다.

1. **그림자는 0개가 됩니다.** 원본의 단 하나뿐인 그림자는 "표면에 놓인 제품 렌더" 전용이었습니다. 그 대상이 사라졌으므로 시스템에서 그림자를 완전히 제거합니다. 입체감은 표면 색 전환과 1px 헤어라인으로만 만듭니다.
2. **밀도를 이중으로 씁니다.** 히어로 영역(초기 화면·상태 화면)은 원본의 80px 호흡을 그대로 지키고, 결과 리스트는 실용 밀도로 내려옵니다. 20건을 훑는 화면에 뷰포트당 한 장은 성립하지 않습니다.
3. **명도 교대 타일 대신 카드 그리드를 씁니다.** 원본의 라이트↔다크 풀블리드 교대는 마케팅 섹션 리듬을 위한 장치입니다. 동등한 20건의 기사에 명도 차를 주면 없는 위계가 생깁니다. 뉴스는 **모든 카드가 같은 흰색**이어야 합니다.

바꾸지 않는 것: 단일 액션 블루, 풀 필 = 액션이라는 문법, 17px 본문, weight 500 부재, 그라디언트 금지, `scale(0.95)` 프레스, 검은 44px 글로벌 내비.

**Key Characteristics**
- 파란색은 화면에 **정확히 세 곳**에만 등장합니다 — 검색 버튼 / 선택된 상태(칩·정렬) / 카드의 원문 링크.
- 카드 제목은 파랗지 않습니다. 제목은 헤드라인이므로 `{colors.ink}`이고, 클릭 신호는 카드 하단의 원문 링크가 담당합니다.
- 풀 필(`{rounded.pill}`)은 "누르는 것"에만 — 검색창, 칩, 정렬, CTA. 기사 카드는 `{rounded.lg}` 18px 사각형입니다.
- 그림자 없음, 그라디언트 없음, 카드별 배경색 없음.
- 상단 검은 바 44px → 흰 검색 히어로 → 파치먼트 프로스티드 툴바(sticky) → 파치먼트 캔버스 위 흰 카드 → 파치먼트 푸터.

---

## 원본 → 이 프로젝트 매핑

| DESIGN_apple.md | news-search | 비고 |
|---|---|---|
| `global-nav` | `app-header` | 검은 44px 바 그대로. 로고 자리에 서비스명 |
| `sub-nav-frosted` | `results-toolbar` | 파치먼트 80% + blur, sticky. 좌: 결과 건수 / 우: 정렬 |
| `search-input` | `search-field` | 히어로에서는 높이 52px로 확대 |
| `configurator-option-chip` / `-selected` | `keyword-chip` / `-selected` | 선택 시 2px `primary-focus` 테두리 |
| `store-utility-card` | `article-card` | 이미지 자리를 제목·요약이 대체 |
| `button-primary` | `search-submit` | 그대로 |
| `button-secondary-pill` | `button-secondary-pill` | 결과없음·에러 화면의 보조 CTA |
| `button-icon-circular` | `search-clear` | 44px, 사진 위가 아니므로 반투명 칩 배경 제거 |
| `text-link` | `article-source-link` | 카드 하단 "원문 보기" |
| `footer` | `footer` | `dense-link` 2.41 유지 |
| `product-tile-light/dark/-2/-3` | **삭제** | 명도 교대 타일 미사용 |
| 제품 그림자 `rgba(0,0,0,0.22) 3px 5px 30px` | **삭제** | 대상 소멸 |
| `floating-sticky-bar` | **삭제** | 구매 흐름 없음 |

---

## Colors

### Accent
- **Action Blue** (`{colors.primary}` #0066cc) — 검색 버튼 배경, 선택된 정렬 배경, 원문 링크 텍스트. **이 셋 외에는 어디에도 쓰지 않습니다.**
- **Focus Blue** (`{colors.primary-focus}` #0071e3) — 키보드 포커스 링(`outline: 2px solid`)과 선택된 칩의 테두리.
- **Sky Link Blue** (`{colors.primary-on-dark}` #2997ff) — `app-header` 안의 링크에만. 라이트 표면에서는 금지.

### Surface
- **Parchment** (`{colors.canvas-parchment}` #f5f5f7) — **페이지 기본 캔버스.** 원본에서는 교대용 타일이었지만 여기서는 흰 카드를 띄우는 바닥입니다.
- **Pure White** (`{colors.canvas}` #ffffff) — 기사 카드, 검색 히어로 섹션, 칩 배경.
- **Pearl** (`{colors.surface-pearl}` #fafafc) — 결과 내 좁히기 입력창. 흰 카드보다 한 단 낮은 보조 입력임을 명도로 알립니다.
- **Pure Black** (`{colors.surface-black}` #000000) — `app-header` 전용. 화면에서 순수 검정이 등장하는 유일한 곳.
- **Skeleton** (`{colors.surface-skeleton}` #f0f0f0) — 로딩 블록.

### Text
- `{colors.ink}` #1d1d1f — 카드 제목, 상태 화면 문구, 검색 입력값
- `{colors.ink-muted-80}` #333333 — 기사 요약
- `{colors.ink-muted-48}` #7a7a7a — 출처·날짜 메타, 비활성 텍스트, 푸터 법적 문구

> 메타 정보(출처·날짜)는 반드시 `{colors.ink-muted-48}`까지 물러나야 합니다. 제목 → 요약 → 메타의 3단 위계가 이 화면의 유일한 정보 구조입니다.

### Hairlines
- `{colors.hairline}` #e0e0e0 — 카드 1px 테두리, 칩 기본 테두리
- `{colors.divider-soft}` #f0f0f0 — `refine-input` 테두리(선이 아니라 링처럼 읽히게)

### Gradient
**없습니다.** 원본과 동일하게 그라디언트 토큰을 정의하지 않습니다.

---

## Typography

### Font Family

SF Pro는 Apple 독점 서체이고, 한글도 커버하지 못합니다. Apple 기기에서는 시스템이 SF Pro Text + Apple SD Gothic Neo를 자동 조합하지만, Windows/Android에서는 대체가 필요합니다.

**Pretendard**를 대체 서체로 씁니다. Pretendard는 Apple SD Gothic Neo의 자소 형태와 메트릭을 참조해 만들어진 오픈소스 서체로, 이 시스템에서 가장 이질감이 적습니다.

```html
<link rel="stylesheet"
  href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css" />
```

```css
--font-display: -apple-system, BlinkMacSystemFont, "SF Pro Display",
                "Apple SD Gothic Neo", "Pretendard Variable", Pretendard, system-ui, sans-serif;
--font-text:    -apple-system, BlinkMacSystemFont, "SF Pro Text",
                "Apple SD Gothic Neo", "Pretendard Variable", Pretendard, system-ui, sans-serif;
```

순서가 중요합니다. macOS/iOS에서는 앞쪽에서 진짜 SF Pro로 해결되고, 그 외 환경에서만 Pretendard로 떨어집니다.

### Hierarchy

| Token | Size | Weight | LH | LS | 사용처 |
|---|---|---|---|---|---|
| `{typography.hero-display}` | 56px | 600 | 1.07 | -0.28px | 초기 화면 히어로 문구 |
| `{typography.display-lg}` | 40px | 600 | 1.10 | 0 | 예비 (현재 미사용) |
| `{typography.display-md}` | 34px | 600 | 1.47 | -0.374px | 결과없음 / 에러 화면 대표 문구 |
| `{typography.lead}` | 28px | 400 | 1.14 | 0.196px | 히어로 보조 문구 |
| `{typography.tagline}` | 21px | 600 | 1.19 | 0.231px | **기사 카드 제목** |
| `{typography.body-strong}` | 17px | 600 | 1.24 | -0.374px | 모바일 카드 제목, 결과 건수 강조 |
| `{typography.body}` | 17px | 400 | 1.47 | -0.374px | 검색 입력값, CTA 라벨 |
| `{typography.body-ko}` | 17px | 400 | **1.6** | **-0.2px** | **기사 요약 등 한글 본문** |
| `{typography.caption}` | 14px | 400 | 1.43 | -0.224px | 칩 라벨, 출처·날짜, 좁히기 입력 |
| `{typography.caption-strong}` | 14px | 600 | 1.29 | -0.224px | 선택된 칩 |
| `{typography.button-utility}` | 14px | 400 | 1.29 | -0.224px | 정렬 버튼 |
| `{typography.fine-print}` | 12px | 400 | 1.0 | -0.12px | 푸터 |
| `{typography.nav-link}` | 12px | 400 | 1.0 | -0.12px | `app-header` 링크 |

### 한글 적용 규칙 (원본에 없던 확장)

원본의 타이포 수치는 라틴 문자 기준입니다. 한글에 그대로 적용하면 두 곳이 어긋납니다.

1. **본문 자간** — `{typography.body}`의 `-0.374px`는 17px 한글에서 자소가 서로 붙습니다. 한글 본문에는 `{typography.body-ko}`(-0.2px)를 씁니다.
2. **본문 행간** — 한글은 라틴보다 글자 상자가 꽉 차서 같은 1.47이 더 답답하게 읽힙니다. 한글 본문은 **1.6**으로 올립니다. 원본의 "1.47 아래로 내리지 말 것" 규칙과 방향이 같습니다(내리는 게 아니라 올림).
3. **디스플레이 자간은 유지** — 21px 이상 제목은 원본 수치를 그대로 씁니다. 큰 글자에서는 타이트한 트래킹이 한글에서도 성립합니다.

### 유지되는 원칙
- **본문은 16px이 아니라 17px.** 이 프로젝트에서도 지킵니다.
- **weight 500 없음.** 사다리는 300 / 400 / 600 / 700. 중간 강조는 항상 600.
- **제목은 700이 아니라 600.**

---

## Layout

### Spacing
기준 8px, 토큰은 원본 그대로 (`xxs` 4 · `xs` 8 · `sm` 12 · `md` 17 · `lg` 24 · `xl` 32 · `xxl` 48 · `section` 80).

**이중 밀도 규칙 — 이 프로젝트의 핵심 변경점**

| 영역 | 세로 여백 | 근거 |
|---|---|---|
| 검색 히어로 / 상태 화면 | `{spacing.section}` 80px | 원본 밀도 유지. 여기는 "한 장면" |
| 결과 리스트 영역 | 상하 `{spacing.xl}` 32px | 스캔 화면. 80px는 스크롤 낭비 |
| 카드 내부 패딩 | `{spacing.lg}` 24px | 원본 `store-utility-card` 그대로 |
| 카드 사이 간격 | `{spacing.sm}` 12px | 리스트 리듬 |
| 카드 내 요소 간격 | 제목→요약 `{spacing.xs}` 8px, 요약→메타 `{spacing.sm}` 12px | |

### Grid & Container
- **최대 콘텐츠 폭 980px.** 원본의 텍스트 중심 섹션(환경 페이지) 기준을 따릅니다. 1440px는 제품 그리드용이라 뉴스에는 넓습니다.
- 카드 그리드: 1068px 이상 2열 / 그 아래 1열
- 거터: `{spacing.lg}` 24px
- 좌우 페이지 여백: 데스크톱 32px, 모바일 20px

### Whitespace
원본의 "여백은 제품의 받침대"를 여기서는 **"여백은 제목의 받침대"**로 읽습니다. 카드 제목 위아래로 최소 8px, 카드 그룹 위로 32px. 다만 20건 리스트에서 원본의 40~64px 규칙을 적용하면 스크롤이 세 배가 됩니다 — 적용하지 않습니다.

---

## Elevation & Depth

| Level | Treatment | 사용처 |
|---|---|---|
| Flat | 그림자·테두리 없음 | 헤더, 히어로, 상태 화면, 푸터 |
| Soft hairline | 1px `{colors.hairline}` | 기사 카드, 칩, 검색창 |
| Backdrop blur | `saturate(180%) blur(20px)` + 파치먼트 80% | `results-toolbar` (sticky) |
| Shadow | **없음** | — |

**그림자 철학.** 원본은 그림자를 하나 가지고 있었고 그것은 제품 사진 전용이었습니다. 이 프로젝트에는 제품 사진이 없으므로 그림자도 없습니다. 카드가 떠 보여야 한다는 요구가 생기면 그림자가 아니라 **파치먼트 바닥 위의 흰 카드**라는 명도 차로 해결합니다. 이미 그렇게 되어 있습니다.

> 카드에 `box-shadow: 0 2px 8px rgba(0,0,0,.06)` 같은 것을 붙이고 싶어지는 순간이 반드시 옵니다. 붙이면 이 문서는 Apple 기반이 아니게 됩니다.

---

## Shapes

| Token | Value | 사용처 |
|---|---|---|
| `{rounded.none}` | 0 | 헤더, 히어로 섹션, 툴바, 푸터 (풀블리드 대역) |
| `{rounded.sm}` | 8px | 카드 내 인라인 요소 (썸네일 사용 시) |
| `{rounded.md}` | 11px | 예비 |
| `{rounded.lg}` | 18px | **기사 카드** |
| `{rounded.pill}` | 9999px | **검색창 · 검색 버튼 · 키워드 칩 · 정렬 · 좁히기 입력 · 보조 CTA** |
| `{rounded.full}` | 50% | `search-clear` 원형 버튼 |

**문법**: 둥근 알약 = 누르는 것. 18px 사각형 = 읽는 것. 0 = 대역. 이 셋 사이에 중간값을 만들지 않습니다.

---

## Components

### `app-header`
상단 고정 44px 검은 바. 좌측에 서비스명 `{typography.nav-link}`(12px/400), 우측에 유틸 링크. 배경 `{colors.surface-black}`, 텍스트 `{colors.on-dark}`. 링크는 약 20px 간격. 스크롤과 무관하게 항상 고정.

### `search-hero`
배경 `{colors.canvas}`, 세로 패딩 `{spacing.section}` 80px. 중앙 정렬 스택:
`{typography.hero-display}` 헤드라인 → `{typography.lead}` 한 줄 보조문 → `search-field` + `search-submit` → 키워드 칩 행.
검색 결과가 뜬 뒤에는 히어로가 축소 모드로 바뀝니다(헤드라인·보조문 숨김, 검색창만 남고 세로 패딩 `{spacing.xl}` 32px).

### `search-field`
높이 44px(히어로에서는 52px), 배경 `{colors.canvas}`, `{rounded.pill}`, 1px `rgba(0,0,0,0.08)` 테두리, 패딩 12×20px, 텍스트 `{typography.body}` 17px. 선행 아이콘 14px `{colors.ink-muted-48}`. 값이 있으면 후행에 `search-clear`.
포커스: `outline: 2px solid {colors.primary-focus}`, 테두리 색 변화 없음.

### `search-submit`
`{colors.primary}` 배경, `{colors.on-primary}` 텍스트, `{typography.body}`, `{rounded.pill}`, 패딩 11×22px.
Active: `transform: scale(0.95)`. Focus: 2px `{colors.primary-focus}` 아웃라인.

### `keyword-chip` / `keyword-chip-selected`
기본: 흰 배경, `{colors.ink}` 텍스트, `{typography.caption}` 14px, `{rounded.pill}`, 패딩 12×16px, 1px `{colors.hairline}` 테두리.
선택: 테두리가 **2px `{colors.primary-focus}`**로 승격, 텍스트는 `{typography.caption-strong}`. 배경색은 바뀌지 않습니다(원본 `configurator-option-chip-selected` 규칙).
터치 타겟 최소 44px 확보 — 패딩이 부족하면 투명 히트 영역으로 채웁니다.

### `results-toolbar`
Sticky, `app-header` 바로 아래(top: 44px). 높이 52px, 배경 `{colors.canvas-parchment}` 80% + `backdrop-filter: saturate(180%) blur(20px)`.
좌측: `"AI" 검색결과 20건` — 검색어는 `{typography.body-strong}`, 나머지는 `{typography.caption}` `{colors.ink-muted-48}`.
우측: `sort-segment` 2개 + `refine-input`.

### `sort-segment` / `sort-segment-selected`
비선택: 흰 배경, `{colors.ink-muted-80}` 텍스트, 1px `{colors.hairline}`, `{rounded.pill}`, 패딩 8×16px, `{typography.button-utility}`.
선택: 배경 `{colors.primary}`, 텍스트 `{colors.on-primary}`, 테두리 없음.
검색어가 없으면 텍스트 `{colors.ink-muted-48}` + `pointer-events: none`.

### `refine-input`
높이 36px, 배경 `{colors.surface-pearl}`, 1px `{colors.divider-soft}`, `{rounded.pill}`, 패딩 8×16px, `{typography.caption}`. 플레이스홀더: `결과 내에서 좁히기`.
검색창(44px/흰색)보다 작고 낮은 명도 — **서버에 다시 묻는 일이 아니라는 것을 형태로 알립니다.**

### `article-card`
배경 `{colors.canvas}`, 1px `{colors.hairline}`, `{rounded.lg}` 18px, 패딩 `{spacing.lg}` 24px, **그림자 없음**. 카드 전체가 링크.

```
제목        {typography.tagline} 21/600 · {colors.ink} · 최대 2줄
요약        {typography.body-ko} 17/400/1.6 · {colors.ink-muted-80} · 최대 2줄(모바일)/3줄(PC)
────────    {spacing.sm} 12px
메타 행     {typography.caption} 14 · {colors.ink-muted-48}
            출처 · 2026.08.18 09:30          원문 보기 →  ← {colors.primary}
```

- 모바일(≤640px)에서 제목은 `{typography.body-strong}` 17/600으로 내려갑니다.
- Active: `transform: scale(0.99)` — 카드는 크므로 0.95보다 약하게.
- **제목을 파랗게 만들지 않습니다.** 파란색은 메타 행 우측 원문 링크에만.

### `skeleton-card`
`article-card`와 동일한 껍데기(흰 배경·헤어라인·18px·24px 패딩)에 `{colors.surface-skeleton}` 블록 3개:
제목 줄 60% 폭 × 21px → 요약 줄 100% + 80% × 17px → 메타 줄 40% × 14px. 모서리 `{rounded.sm}`.
애니메이션은 shimmer가 아니라 **opacity 펄스**(1 → 0.55 → 1, 1.2s). 4장 노출.

> 화면 전체를 덮는 스피너나 오버레이는 쓰지 않습니다. 원본 시스템에는 로딩 오버레이가 존재하지 않습니다.

### `state-panel` — 결과없음 / 에러 / 초기
파치먼트 배경, 세로 패딩 80px, 중앙 정렬:
`{typography.display-md}` 34/600 대표 문구 → `{typography.caption}` `{colors.ink-muted-48}` 보조 문구 → 액션.

| 상태 | 대표 문구 | 액션 |
|---|---|---|
| 결과 없음 | `'OO'에 대한 검색 결과가 없습니다` | 키워드 칩 재노출 |
| 좁히기 결과 0건 | `20건 중 조건에 맞는 기사가 없습니다` | `button-secondary-pill` "조건 지우기" |
| 에러 | PRD §F6의 상황별 문구 | `search-submit` 스타일 "다시 시도" |

아이콘·일러스트는 넣지 않습니다. 원본에는 장식 그래픽이 없습니다.

### `footer`
파치먼트 배경, 세로 패딩 64px, `{typography.fine-print}` 12px `{colors.ink-muted-48}`.
"뉴스 데이터 제공: 네이버 검색 API" 표기 필수. 링크가 여러 줄이 되면 `{typography.dense-link}`(17/400/2.41)를 씁니다.

---

## Motion

원본 규칙을 그대로 승계합니다: **hover는 문서화하지 않습니다. Default와 Active만 정의합니다.**

| 대상 | 동작 |
|---|---|
| 모든 버튼·칩 | Active `transform: scale(0.95)` |
| 기사 카드 | Active `transform: scale(0.99)` |
| 상태 전환(로딩→결과 등) | `opacity 200ms ease-out` |
| 카드 진입 | opacity 0→1 + translateY 8px→0, 200ms, 카드당 20ms 지연 (최대 8장까지만) |
| 스켈레톤 | opacity 펄스 1.2s |

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

---

## Do's and Don'ts

### Do
- `{colors.primary}`는 **검색 버튼 / 선택된 상태 / 원문 링크** 세 곳에만.
- 본문은 17px. 16px로 내리지 않습니다.
- 한글 본문은 `{typography.body-ko}`(1.6 / -0.2px)로.
- 풀 필은 누르는 것에만, 18px 라운드는 읽는 것에만.
- 프레스 상태는 `scale(0.95)` — 시스템 전역 마이크로 인터랙션.
- 위계가 부족하면 요소를 더하지 말고 **명도를 한 단 내리세요**(ink → ink-muted-80 → ink-muted-48).
- `app-header`는 순수 검정 유지. 화면에서 검정이 나오는 유일한 곳입니다.

### Don't
- ❌ 두 번째 강조색 도입. 파란색 하나뿐입니다.
- ❌ 카드·버튼·텍스트에 그림자. 이 시스템에 그림자는 0개입니다.
- ❌ 장식용 그라디언트.
- ❌ 카드마다 다른 배경색 (PRD §7 금지사항과 동일).
- ❌ weight 500. 사다리는 300/400/600/700.
- ❌ 카드 제목을 파랗게, 또는 밑줄로.
- ❌ 로딩 시 화면 전체 오버레이 / 스피너.
- ❌ 라운드 문법 혼용 (12px, 16px 같은 중간값 금지).
- ❌ `{colors.primary-on-dark}`를 밝은 표면에 사용.

---

## Responsive Behavior

### Breakpoints

| 이름 | 폭 | 주요 변화 |
|---|---|---|
| Small phone | ≤ 480px | 히어로 헤드라인 28px, 섹션 패딩 48px, 칩 가로 스크롤 |
| Phone | 481–640px | 카드 1열, 카드 제목 `{typography.body-strong}` 17px, 툴바 2행 |
| Tablet | 641–1067px | 카드 1열(넓게), 툴바 1행 복귀, 히어로 34px |
| Desktop | 1068–1440px | 카드 2열, 히어로 40~56px, 콘텐츠 최대 980px |
| Wide | ≥ 1441px | 980px 고정, 여백이 나머지를 흡수 |

> ⚠️ PRD §F8에는 640 / 1024 / 1025 기준이 적혀 있습니다. **이 문서의 480 / 640 / 1068 / 1440으로 PRD를 수정**해야 합니다. 토큰의 단일 출처는 DESIGN.md입니다.

### Collapsing Strategy
- **app-header**: 데스크톱 링크 행 → 640px 이하에서 서비스명만
- **results-toolbar**: 1행(좌 건수 / 우 정렬+좁히기) → 640px 이하 2행(1행 건수+정렬, 2행 좁히기 전체 폭). sticky는 유지
- **키워드 칩**: 줄바꿈 → 640px 이하 가로 스크롤(`overflow-x: auto`, 스크롤바 숨김, 좌우 20px 패딩)
- **검색창+버튼**: 가로 배치 → 480px 이하 세로 배치(버튼 전체 폭)
- **카드 그리드**: 2열 → 1068px 이하 1열
- **히어로 타이포**: 56px → 1068px에서 40px → 640px에서 34px → 480px에서 28px

### Touch Targets
- 최소 44 × 44px.
- `keyword-chip`은 시각 높이가 40px 남짓이므로 투명 히트 영역으로 44px를 채웁니다.
- `sort-segment`(높이 33px)와 `refine-input`(36px)은 모바일에서 44px로 확대합니다.

---

## 구현 참고

### CSS 변수 (`style.css` 상단)
```css
:root {
  --primary: #0066cc;
  --primary-focus: #0071e3;
  --ink: #1d1d1f;
  --ink-80: #333333;
  --ink-48: #7a7a7a;
  --canvas: #ffffff;
  --parchment: #f5f5f7;
  --pearl: #fafafc;
  --hairline: #e0e0e0;
  --divider-soft: #f0f0f0;
  --skeleton: #f0f0f0;
  --r-sm: 8px;
  --r-lg: 18px;
  --r-pill: 9999px;
}
body {
  background: var(--parchment);
  color: var(--ink);
  font-family: var(--font-text);
  font-size: 17px;
  line-height: 1.6;
  letter-spacing: -0.2px;
}
```

### Tailwind CDN 설정 (`index.html` `<head>`)
```html
<script>
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          primary: '#0066cc',
          'primary-focus': '#0071e3',
          ink: '#1d1d1f',
          'ink-80': '#333333',
          'ink-48': '#7a7a7a',
          parchment: '#f5f5f7',
          pearl: '#fafafc',
          hairline: '#e0e0e0',
        },
        borderRadius: { card: '18px', pill: '9999px' },
        maxWidth: { content: '980px' },
        screens: { xs: '481px', sm: '641px', lg: '1068px', xl: '1441px' },
      },
    },
  };
</script>
```

> Tailwind 기본 `screens`(sm 640 / md 768 / lg 1024 / xl 1280)를 그대로 쓰면 이 문서의 브레이크포인트와 어긋납니다. 위 설정으로 덮어씁니다.

---

## Known Gaps

- **원본에 없어 새로 정의한 것**: 로딩 스켈레톤, 결과없음·에러 화면(`state-panel`), `refine-input`, `sort-segment`, 한글 타이포 오버라이드(`body-ko`). 원본 문서는 "폼 검증·에러 상태는 분석 페이지에 없었다"고 명시하고 있습니다 — 이 부분은 Apple의 실제 규칙이 아니라 이 시스템의 문법에서 유추한 확장입니다.
- **다크모드 미정의.** 원본도 라이트 우세 시스템만 문서화되어 있습니다. PRD §3의 선택 기능 F13은 시간이 남을 때 별도 토큰 세트를 정의한 뒤 착수합니다.
- **썸네일 이미지 없음.** 네이버 뉴스 검색 API는 이미지 URL을 제공하지 않습니다. `{rounded.sm}` 인라인 이미지 규칙은 정의만 해두고 미사용 상태입니다.
- **`{typography.display-lg}`, `{rounded.md}`** 는 원본 호환을 위해 남겨둔 미사용 토큰입니다.

## Iteration Guide

1. 한 번에 컴포넌트 하나만 수정하고, YAML 키로 지목합니다 (`{component.article-card}`).
2. 변형은 `-selected`, `-active`, `-focus` 접미사로 `components:` 아래 별도 항목으로 만듭니다.
3. 코드에 HEX를 직접 쓰지 않습니다. 항상 토큰 참조.
4. hover는 문서화하지 않습니다. Default와 Active만.
5. 강조가 필요할 때: 색을 더하지 말고 **명도를 내리거나 표면을 바꾸세요**.
6. 그림자를 추가하고 싶다면, 그 요구는 대개 "여백이 부족하다"는 신호입니다.
