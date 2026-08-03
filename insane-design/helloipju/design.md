---
schema_version: 3.1
slug: helloipju
service_name: 헬로입주 (Hello Ipju)
site_url: https://www.helloipju.co.kr/
fetched_at: 2026-07-09
default_theme: light
brand_color: "#3E7EFF"
primary_font: Pretendard
font_weight_normal: 400
token_prefix: 없음 (raw hex, semantic alias 미사용)

bold_direction: "Friendly Fintech"
aesthetic_category: "Friendly Fintech"
signature_element: section_transition
code_complexity: medium

medium: web
medium_confidence: high
---

# DESIGN.md — 헬로입주 (Hello Ipju) (Claude Code Edition)

---

## 00. Visual Theme & Atmosphere

헬로입주는 **"모바일 앱을 그대로 웹으로 옮긴 O2O 견적 비교 플랫폼"**이다. 입주청소·줄눈·탄성코트·나노코팅·새집증후군·에어컨청소 등 시공 견적을 비교하는 서비스로, 전체 페이지가 `min-width:360px / max-width:580px`의 좁은 모바일 뷰포트 컨테이너 안에 담기고, 1200px 이상 데스크톱에서는 이 컨테이너가 화면 중앙(정확히는 우측 50%)에 고정된 채 좌측에 앱 다운로드 QR 코드 패널이 나타난다. 즉 데스크톱 브라우저에서도 "모바일 앱을 보고 있다"는 느낌을 의도적으로 유지한다.

색상 전략은 **"단일 고채도 브랜드 블루(`#3E7EFF`, HSL 채도 100%) + 3단 뉴트럴 그레이 레이어"**다. 브랜드 컬러는 로고, 활성 탭, 강조 텍스트, 가격 배지처럼 정확히 포인트가 필요한 곳에만 등장하고 절대 배경 전체를 채우지 않는다. 대신 배경은 바깥에서 안쪽으로 `#FAFAFC`(최외곽 wrapper) → `#F5F5F5`(콘텐츠 영역) → `#FFFFFF`(카드 표면)로 3단계 명도가 미세하게 겹치며, 이 명도 차이만으로 카드가 배경에서 "떠 보이는" 입체감을 만든다. 강한 border 없이도 카드 경계가 분명한 이유가 여기에 있다. 로고 아이콘에는 `#3E7EFF → #2DA395`(블루→틸) 그라디언트가 쓰여 브랜드에 약간의 생동감을 더한다.

타이포그래피는 셀프 호스팅한 **Pretendard** 하나로 통일되어 있다(`400/500/600/700` 실사용 확인, `800`은 `@font-face`에 로드만 되어 있고 실사용처는 CSS에서 확인되지 않음). 본문·라벨 대부분이 `12~14px`에 몰려 있고, 가장 큰 텍스트도 `18px`(섹션 강조 카피)에 그친다 — Stripe류 사이트처럼 헤딩과 본문 사이의 극단적 크기 대비를 주는 대신, weight(500 vs 700)와 color(`#222222` vs `#999999`)로 위계를 나눈다. 흥미롭게도 Mantine `Title`(`h2`) 컴포넌트의 기본 크기는 `26px`이지만 이 사이트는 `font-size:16px`로 명시적으로 오버라이드해서 헤딩도 카드 본문과 비슷한 크기로 눌러놨다 — "타이틀이 커서 위압적인 느낌"을 의도적으로 피한 것으로 보인다.

레이아웃은 카드가 조밀하게 쌓이는 모바일 리스트형이다. 상단 가이드 배너 → 2열 그리드(입주청소/줄눈, 큰 카드) → 4열 아이콘 로우(탄성코트/나노코팅/새집증후군/에어컨청소) → 그라디언트 배너(이사비용계산기) → Q&A 카드 → 캐러셀(시공 상식) 순으로, 섹션 간 별도 여백보다는 **카드 자체의 그림자 깊이(`rgba(0,0,0,0.02)` ~ `rgba(0,0,0,0.1)`)로 시각적 리듬**을 만든다. 큰 카드는 무거운 그림자(`0 4px 24px rgba(0,0,0,0.08)`), 리스트형 카드는 아주 옅은 그림자(`0 4px 14px rgba(0,0,0,0.02)`)를 쓰는 식으로 콘텐츠 중요도에 따라 elevation을 세밀하게 구분한다.

인터랙션은 과하지 않은 마이크로 인터랙션 수준이다 — 카드 hover 시 배경이 `#FAFAFA`로 살짝 어두워지거나 이미지가 `scale(1.075~1.1)`로 확대되고, 아이콘은 `slideInFromRight 0.4s` 애니메이션으로 등장하며, 로딩 중에는 Mantine skeleton shimmer(`1500ms linear infinite`)가 표시된다. 스크롤 트리거나 패럴랙스 같은 무거운 연출은 없다.

### Key Characteristics

- 단일 고채도 브랜드 블루 `#3E7EFF` (HSL 채도 100%) — 면적이 아니라 포인트로만 사용
- 3단 뉴트럴 그레이 레이어: `#FAFAFC`(wrapper) → `#F5F5F5`(콘텐츠) → `#FFFFFF`(카드) — border 대신 명도 차이로 입체감
- 로고 그라디언트 `#3E7EFF → #2DA395` (블루→틸)
- Pretendard 단일 서체, `400/500/600/700` weight, `12~18px` 좁은 스케일
- Mantine `Title`(h2) 기본 `26px`를 `16px`로 강제 축소 — 헤딩이 위압적이지 않음
- 카드 그림자 깊이로 elevation 구분 (`rgba(0,0,0,0.02)` 얕음 → `rgba(0,0,0,0.1)` 깊음)
- 모바일 컨테이너 `360~580px` 고정, 데스크톱(1200px+)에서도 이 폭을 유지하고 좌측에 QR 패널 노출
- CSS 아키텍처: CSS 커스텀 프로퍼티/디자인 토큰 없음 — Emotion CSS-in-JS로 raw hex 직접 하드코딩 (Mantine UI 컴포넌트 기반)

### 🆕 BOLD Direction Summary (apply Lv3 입력점)

> **BOLD Direction**: Friendly Fintech
> **Aesthetic Category**: Friendly Fintech
> **Signature Element**: 이 사이트는 **배경(`#F5F5F5`)과 카드 표면(`#FFFFFF`)의 미세한 명도 대비로 만들어지는 레이어드 카드 시스템**으로 기억된다. (표준 4개 카테고리 중 완전히 일치하는 것은 없음 — `section_transition`이 가장 근접하나, 실제로는 섹션 간 배경색이 드라마틱하게 바뀌는 것이 아니라 카드 표면과 배경의 3단 그레이 차이가 리듬을 만드는 방식임을 밝혀둔다)
> **Code Complexity**: medium — CSS 변수 없이 raw hex 직접 사용, hover scale/배경전환 다수, slideIn 애니메이션 + skeleton shimmer. scroll-trigger나 parallax는 없음.

---

## 01. Quick Start

> 5분 안에 헬로입주처럼 만들기 — 3가지만 하면 80%

```css
/* 1. 폰트 + weight */
body {
  font-family: "Pretendard", -apple-system, BlinkMacSystemFont,
    system-ui, sans-serif;
  font-weight: 400;
}

/* 2. 배경 + 텍스트 — 3단 뉴트럴 레이어 주의 */
:root {
  --bg-outer: #FAFAFC;   /* 최외곽 wrapper */
  --bg-content: #F5F5F5; /* 헤더/콘텐츠 영역 */
  --surface: #FFFFFF;    /* 카드 표면 */
  --fg: #222222;
}
body { background: var(--bg-outer); color: var(--fg); }

/* 3. 브랜드 컬러 */
:root { --brand: #3E7EFF; }
```

**절대 하지 말아야 할 것 하나**: 배경을 흰색(`#FFFFFF`) 하나로 퉁치지 마라. 이 사이트는 `#FAFAFC`(wrapper) / `#F5F5F5`(콘텐츠) / `#FFFFFF`(카드)의 3단 그레이 레이어를 겹쳐서 border 없이도 카드가 배경 위에 "떠 보이게" 만든다. 배경을 단색으로 통일하면 카드 구분이 밋밋해지고 입체감이 사라진다.

---

## 02. Provenance

| | |
|---|---|
| Source URL | `https://www.helloipju.co.kr/` |
| Fetched | 2026-07-09 |
| Extractor | curl + Chrome Desktop UA (Tier 1 성공, 이후 tier 불필요) |
| HTML size | 124,345 bytes (Next.js Pages Router SSR) |
| CSS files | 1개 외부(3,605 bytes) + 86개 인라인 `<style data-emotion>` 태그(합계 33,926자) — 총 37,531자 |
| Token prefix | 없음 — CSS 커스텀 프로퍼티 0개, raw hex 직접 사용 |
| Method | CSS 직접 파싱 + hex frequency 분석(brand_candidates.json) · AI는 분류/서술만 수행, hex 생성 없음 |

---

## 03. Tech Stack

- **Framework**: Next.js Pages Router (`pages/_app`, `pages/index` 청크 확인) SSR
- **Design system**: 없음 — 별도 디자인 토큰 시스템 미구축
- **CSS architecture**: 단일 계층. CSS 커스텀 프로퍼티/semantic alias 없이 **Emotion CSS-in-JS가 컴포넌트 렌더링 시점에 raw hex를 직접 클래스로 굽는다**
  ```
  <style data-emotion="css xxxxxx">.css-xxxxxx{color:#222222;...}</style>
  ```
- **UI library**: Mantine (`mantine-Text-root`, `mantine-Title-root`, `mantine-Skeleton-root`, `mantine-Carousel-root` 클래스명 확인)
- **Class naming**: Emotion 해시 클래스(`css-{6자 해시}`) + Mantine 컴포넌트 prefix(`mantine-{Component}-{part}` 또는 `mantine-{6자 해시}`)
- **Default theme**: light (`body { background-color:#fafafc; color:#222 }`)
- **Font loading**: 셀프 호스팅 Pretendard `.woff2` (`@font-face`, weight 400/500/600/700/800 — 800은 로드만 되고 실사용 미확인), fallback `-apple-system, BlinkMacSystemFont, system-ui, sans-serif`
- **Canonical anchor**: `#3E7EFF` — 로고 SVG `fill`, 하단 탭 active color, 강조 텍스트/가격 배지 color, 그라디언트 시작색

---

## 04. Font Stack

- **Display/Body**: `Pretendard` (오픈소스, 무료 — 우아한형제들 배포)
- **Fallback**: `-apple-system, BlinkMacSystemFont, system-ui, sans-serif`
- **Weight normal / bold**: `400` / `700`
- **실사용 weight**: `400, 500, 600, 700` (500이 가장 빈번 — 본문/라벨 기본값)

```css
:root {
  --helloipju-font-family: "Pretendard", -apple-system,
    BlinkMacSystemFont, system-ui, sans-serif;
  --helloipju-font-weight-normal: 400;
  --helloipju-font-weight-bold: 700;
}
body {
  font-family: var(--helloipju-font-family);
  font-weight: var(--helloipju-font-weight-normal);
}
```

---

## 05. Typography Scale

> ⚠️ CSS 변수 기반 스케일이 없음 — 아래는 실제 렌더링된 HTML/CSS에서 관찰된 값을 역추출한 표. Mantine `Title`(h2)의 라이브러리 기본값(`26px`)이 `16px`로 오버라이드되는 등, "컴포넌트 기본값 ≠ 실사용값"인 경우가 있어 반드시 실사용값을 기준으로 삼는다.

| Token(역할) | Size | Weight | Line-height | Letter-spacing |
|---|---|---|---|---|
| 섹션 강조 카피 (예: "10분만에 가성비 1위...") | 18px | 700 | 140% | — |
| 헤더 nav 링크 (예: "입주 가이드 보기") | 16px | 700 | 1.55 | — |
| 카드 타이틀 (예: "입주 청소") | 16px | 700 | 140% | 0.8px |
| 섹션 h2 타이틀 (Mantine Title 오버라이드) | 16px | 700 | 1.35 | — |
| 배너 강조 타이틀 (예: "나의 이사 비용 계산기") | 16px | 700 | 22px | — |
| 매거진/썸네일 아이템 타이틀 | 14px | 500 | 20px | — |
| 헤더 nav 서브텍스트 | 14px | 500 | 1.55 | — |
| 배너 서브텍스트 | 14px | 500 | 20px | — |
| 섹션 소제목 (예: "시공에 대해 묻고 답하기") | 14px | 500 | 1.55 | — |
| 카드 설명 텍스트 | 12px | 500 | 140% | 0.6px |
| 소형 아이콘 카드 라벨 (중앙 정렬) | 12px | 600 | 140% | 0.6px |
| 가격/할인 배지 | 12px (0.75rem) | 500 | — | — |
| 풋터 링크 | 12px | 500 | 17px / 19px | — |
| 풋터 저작권 | 12px | 400 | 19px | — |
| 소형 배지 서브텍스트 | 11px | 400 | 16px | — |
| 미니 추천카드 타이틀 | 11px | 600 | — | — |
| 미니 추천카드 서브텍스트 | 8px | 400 | — | — |

> ⚠️ 헤딩과 본문의 크기 배수가 매우 좁다(최대 18px, 최소 8px — 약 2.25배). Stripe식 극단적 typo_contrast가 아니라 **weight(500↔700)와 color(`#222`↔`#999`)로 위계를 나누는 방식**이 이 사이트의 핵심 타이포 전략이다.

---

## 06. Colors

> ⚠️ 이 사이트는 브랜드 컬러 ramp(25/300/500/600/900 등 단계별 tint)를 설계하지 않았다. CSS에 실존하는 hex만 나열한다 — 없는 중간 단계를 지어내지 않는다.

### 06-1. Brand

| Role | Hex | Usage |
|---|---|---|
| Brand primary (anchor) | `#3E7EFF` | 로고 fill, 활성 탭, 강조 텍스트, 가격 강조, 그라디언트 시작 |
| Brand gradient end | `#2DA395` | 로고 아이콘 그라디언트 끝점 (틸) |
| Focus ring (프레임워크 기본값) | `#3496F3` | Mantine 텍스트 컴포넌트 `:focus` outline — 디자인 의도라기보다 UI 라이브러리 기본 접근성 색상으로 추정 |
| Hover 보조 blue | `#3187E4` | 선택형 미니카드 hover 시 outline 색 |

### 06-2. Brand Gradient (로고 아이콘)

```css
/* SVG linearGradient, 0.07~0.81 offset */
background: linear-gradient(135deg, #3E7EFF 7%, #2DA395 81%);
```

### 06-3. Neutral / Surface Layer (3단)

| Layer | Hex | Usage |
|---|---|---|
| Outer wrapper | `#FAFAFC` | `body` 배경, 페이지 최외곽 |
| Content area | `#F5F5F5` | 헤더 배경, `main` 콘텐츠 영역 배경 |
| Card surface | `#FFFFFF` | 모든 카드/배너 기본 배경 |
| Card hover | `#FAFAFA` | 카드 hover 시 배경 |
| Card alt surface | `#F9F9F9` | 썸네일 카드 대체 배경 |

### 06-4. Text

| Token | Hex | Usage |
|---|---|---|
| Text primary | `#222222` | 기본 본문, body color |
| Text strong (nav) | `#171717` | 헤더 nav 링크 강조 |
| Text strong (banner) | `#1A1A1A` | 배너 타이틀 |
| Text heading (card) | `#373A40` | 카드 타이틀 |
| Text muted (card desc) | `#83848B` | 카드 설명 |
| Text muted | `#999999` | 서브텍스트, 배너 설명 |
| Text subtle | `#757575` | 풋터 링크 |
| Text faint | `#666666` | 섹션 소제목 |
| Text faintest | `#AAAAAA` | 풋터 저작권, 타임스탬프류 |
| Badge text (dark) | `#111827` | 소형 추천 배지 타이틀 |
| Badge text (muted) | `#6B7280` | 소형 추천 배지 서브텍스트 |

### 06-5. Border / Divider

| Token | Hex | Usage |
|---|---|---|
| Divider | `#DEE2E6` | 리스트 아이템 하단 border (0.75px) |
| Divider (light) | `#F3F4F6` | 매거진 리스트 아이템 border |
| Divider (top) | `#EEEEEE` | 풋터 상단 border |

### 06-6. Accent

| Token | Hex | Usage |
|---|---|---|
| Warm cream gradient start | `#FFE3B4` | 이사비용계산기 배너 그라디언트 시작 |
| Gradient end (white) | `#FFFFFF` | 배너 그라디언트 종료 (74.54%) |

```css
/* 이사비용계산기 배너 */
background: linear-gradient(253.13deg, #FFE3B4 17.3%, #FFFFFF 74.54%);
```

> ⚠️ **Success / Error 시맨틱 컬러는 이 페이지(홈)의 CSS에서 발견되지 않았다.** 지어내지 않고 N/A로 남긴다 — 폼/에러 상태가 있는 다른 페이지에서 별도 확인 필요.

### 06-7. Dominant Colors (실제 CSS 빈도, brand_candidates.json 기준)

| Rank | Hex | Count | Role |
|---|---|---|---|
| 1 | `#FFFFFF` | 40 | 카드 표면 |
| 2 | `#3496F3` | 28 | focus outline (프레임워크 기본) |
| 2 | `#3E7EFF` | 28 | 브랜드 primary |
| 4 | `#AAAAAA` | 13 | 텍스트 최약 |
| 5 | `#CCCCCC` | 12 | 스켈레톤 로딩 |
| 6 | `#222222` | 9 | 텍스트 기본 |
| 7 | `#999999` | 6 | 텍스트 뮤트 |
| 7 | `#FAFAFA` | 6 | 카드 hover |

---

## 07. Spacing

> ⚠️ 8pt/4pt 같은 엄격한 배수 그리드가 아니라 **자유값(free-value) 방식**이다. 대부분 짝수이지만 `7px`, `9px`, `15px` 같은 홀수 값도 실사용된다 — 임의로 반올림하지 말 것.

| Value | Use case |
|---|---|
| 2px | 아이콘 라벨 그룹 간 최소 gap |
| 4px | 아이콘-텍스트 그룹 gap |
| 6px | 리뷰 카드 내부 gap |
| 7px | 리스트 아이템 gap |
| 8px | 표준 소형 gap (아이콘 카드 grid, skeleton) |
| 9px | 소형 아이콘 카드 내부 padding |
| 10px | 카드 내부 요소 gap |
| 12px | 매거진 아이템 padding, 카드 gap |
| 14px | 서비스 카드 그리드 gap, 카드 세로 padding |
| 15px | 서비스 카드 가로 padding |
| 16px | 카드 gap, 헤더 가로 padding |
| 18px | 헤더/배너 padding |
| 20px | 헤더 세로 padding, 카드 padding |
| 24px | Stack 요소 간 margin |
| 28px | 최대 카드 가로 padding |

**주요 컨테이너 값**:
- 모바일 컨테이너 폭 → `min-width:360px / max-width:580px`
- 헤더 높이 → `60px`
- 하단 네비 padding-bottom → `62px`(withBottomNav) / `67px`(sendbird 채널리스트)

---

## 08. Radius

| Value | Context |
|---|---|
| 4px | 스켈레톤 로딩 placeholder |
| 5px | 매거진 썸네일 상단 코너 (top-left/top-right만) |
| 8px | 가격 배지, 하단 sticky CTA 상단 코너(`8px 8px 0 0`) |
| 9px | 선택형 미니카드(m6lrnn) |
| 10px | 가이드 배너, 리뷰 카드, Q&A wrapper 카드 |
| 11.136px | 소형 서비스 아이콘 카드 (반응형 scale 산출값 — 원 설계값은 약 12px로 추정) |
| 12px | 매거진 썸네일 컨테이너 |
| 14px | 서비스 카드(대), Q&A 매거진 카드, 이사비용계산기 배너 |
| 54px | 원형 아바타 (54px = 완전 원형) |

---

## 09. Shadows

> 단층 shadow 사용. Stripe식 dual-layer는 아니지만, **opacity를 `0.02~0.1` 사이에서 세밀하게 조절해 elevation 단계를 구분**하는 것이 이 사이트의 패턴이다.

| Level | Value | Usage |
|---|---|---|
| xs (배지) | `0px 0px 5px 0px #00000040` | 가격/이미지 배지 |
| sm (리스트 카드) | `0 4px 14px 0 rgba(0,0,0,0.02)` | 리뷰/Q&A/매거진 리스트 카드 (가장 옅음) |
| sm-alt (서비스 카드 대) | `0px 4px 12px 0px rgba(0,0,0,0.04)` | 2열 서비스 카드 |
| sm-scaled (서비스 카드 소) | `0px 3.182px 9.545px 0px rgba(0,0,0,0.04)` | 4열 아이콘 카드 (반응형 scale) |
| md (강조 카드) | `0 4px 24px 0 rgba(0,0,0,0.08)` | 가이드 배너, 이사비용계산기 배너 |
| md (sticky CTA) | `0px 0px 12px 0px rgba(0,0,0,0.06)` | 하단 고정 CTA 바 |
| lg (미니 선택카드) | `0px 4px 15px 0px rgba(0,0,0,0.1)` | 선택형 미니카드 (가장 진함) |
| xl (전체 wrapper) | `0px 0px 74px 0px rgba(0,0,0,0.1)` | 페이지 전체 wrapper — 데스크톱에서 "떠 있는 카드"처럼 보이게 함 |

---

## 10. Motion

| Pattern | Value | Usage |
|---|---|---|
| fadeIn | `1s` (opacity 0→1) | 페이지 진입 시 콘텐츠 wrapper |
| hover 배경 전환 | `background-color 0.2s ease` | 카드 hover |
| hover 이미지 확대 | `transform: scale(1.075)` / `scale(1.1)`, `transition 0.2~0.25s` | 배너/썸네일 이미지 hover |
| slideInFromRight | `0.4s ease-out, 0.2s delay, backwards` | 서비스 카드 아이콘 등장 |
| skeleton shimmer | `1500ms linear infinite` | 로딩 placeholder |
| bottom-sheet show/hide | `250ms`, `translateY(100%↔0)` | 하단 시트/CTA 등장·퇴장 |
| pulse ring | `box-shadow 0 0 0.5px → 4.4px`, opacity `0.6→0` | (특정 UI의) 강조 pulse 효과 |
| header bg/top 전환 | `background-color 200ms ease, top 100ms ease` | 헤더 스크롤 시 |

---

## 11. Layout Patterns

### Grid System
- **Content max-width**: `580px` (모바일 컨테이너), 데스크톱 1200px+에서는 우측 50% 영역 안에 동일 580px 컨테이너 고정
- **Grid type**: CSS Grid(서비스 카드 2열) + Flexbox(대부분의 레이아웃)
- **Column count**: 2열(대카드) / 4열(flex, 소형 아이콘 카드)
- **Gutter**: `14px`

### Hero
- **Pattern Summary**: "전통적 히어로 없음 + 상단 헤더(60px) + 카드형 가이드 배너 + 2단 서비스 카드 그리드가 히어로 역할 대체"
- Layout: 헤더 로고(좌) → visually-hidden h1(SEO 전용, 실제 화면 비노출) → 가이드 배너 카드 → 강조 카피("10분만에 가성비 1위 업체 만나기") → 서비스 카드 그리드
- Background: `#F5F5F5` solid (콘텐츠 영역 배경)
- **Background Treatment**: solid — 그라디언트/노이즈/이미지 오버레이 없음. 유일한 그라디언트는 카드 내부(계산기 배너, 로고)에 국한
- H1: `visually-hidden` 처리(`position:absolute; width:1px; height:1px; clip:rect(0,0,0,0)`) — 시각적으로는 존재하지 않고 SEO 텍스트로만 존재. 화면상 실질 헤딩은 18px/700 강조 카피
- Max-width: `580px`

### Section Rhythm
```css
/* 섹션 자체의 표준 padding 규칙은 없고, 카드마다 개별 padding을 가짐 */
.card-large { padding: 16px 15px; }   /* 서비스 카드 대 */
.card-banner { padding: 18px 14px; }  /* 배너형 카드 */
.card-list { padding: 20px 0 10px; }  /* 리스트 wrapper 카드 */
.footer { padding: 30px 16px 40px; }
```

### Card Patterns
- **Card background**: `#FFFFFF` (기본) / `#F9F9F9` (썸네일 대체)
- **Card border**: 없음 (border 대신 배경 명도 차이 + shadow로 구분)
- **Card radius**: `8~14px` (용도별 상이, §08 참조)
- **Card padding**: `9px~20px` (용도별 상이, §07 참조)
- **Card shadow**: `rgba(0,0,0,0.02)`(리스트) ~ `rgba(0,0,0,0.1)`(강조) — elevation 세분화
- **Hover**: 배경 `#FAFAFA`로 전환(`0.2s ease`) 또는 내부 이미지 `scale(1.075~1.1)`

### Navigation Structure
- **Type**: 상단 헤더(로고만, 좌측 정렬) + 하단 고정 탭바(5개 아이템)
- **Position**: 상단 `fixed; top:0`, 하단 `fixed; bottom:0`
- **Height**: 상단 `60px`, 하단 탭바는 높이 미고정(padding 기반)
- **Background**: 상단 `#F5F5F5` (스크롤 시 `transparent` 클래스 전환 가능), 하단 `#FFFFFF`
- **Border**: 없음 — 그림자로 구분(하단 탭바 `0px 0px 12px rgba(0,0,0,0.06)`)
- **Active state**: 하단 탭 active 시 색상 `#3E7EFF`로 전환

### Content Width
- **Prose max-width**: 별도 prose 영역 없음 (카드 기반 콘텐츠)
- **Container max-width**: `580px` (모바일) / 데스크톱은 좌측 QR패널(35%) + 우측 580px 컨테이너
- **Sidebar width**: `35%` (1200px+ 전용, QR코드+앱다운로드 유도 패널)

---

## 12. Responsive Behavior

### Breakpoints

| Name | Value | Description |
|---|---|---|
| Small mobile | `max-width: 500px` | 소형 모바일 폰트/margin 축소 (예: 배너 텍스트 12px→16px 전환점) |
| Container edge | `max-width: 580px` | 모바일 컨테이너 자체의 상한 — 이 값을 넘으면 sendbird 위젯 등이 100% 폭으로 전환 |
| Mid | `min-width/max-width: 800px` | FAB(플로팅 액션 버튼) 위치 조정, 특정 아이콘 노출 여부 |
| Desktop | `min-width: 1200px` | 좌측 QR 패널 노출 + 컨테이너가 화면 우측 50%로 이동 |

> 관찰: `min-width` 기반 쿼리가 다수이나 `max-width` 쿼리도 섞여 있어 순수 모바일 퍼스트라기보다 **"모바일 앱 컨테이너를 기준으로 좌우에 조건부 요소를 추가"**하는 방식에 가깝다.

### Touch Targets
- **Minimum tap size**: 아이콘 버튼 `40~54px` (원형 아바타 54px, 아이콘 버튼 40~50px) — 44px 권장 기준 충족
- **Button height (mobile)**: 명시적 버튼 컴포넌트보다 카드 전체가 탭 영역(카드 높이 `80~130px`)
- **Input height**: 이 페이지(홈)에는 텍스트 입력 필드가 없어 확인 불가 (N/A)

### Collapsing Strategy
- **Navigation**: 하단 탭바는 모든 화면 크기에서 유지(접히지 않음) — 대신 1200px+에서 좌측에 QR 패널이 "추가"되는 방식
- **Grid columns**: 2열/4열 그리드는 화면 크기와 무관하게 고정(컨테이너 자체가 580px로 제한되므로 반응형 컬럼 축소가 불필요)
- **Sidebar**: 1200px 미만에서는 `display:none`, 1200px 이상에서 `width:35%`로 등장
- **Hero**: 별도 hero 레이아웃 변경 없음 (컨테이너 자체가 고정폭)

### Image Behavior
- **Strategy**: Next.js `<Image>` (`data-nimg`) + WebP, `srcSet` 다중 해상도(128~3840w)
- **Max-width**: 대부분 `100%` 또는 고정 px(아이콘류)
- **Aspect ratio**: 배너 이미지 `padding-top:52.4%` 방식(고정 비율 박스), 썸네일 `168×124px` 고정

---

## 13. Components

### Buttons
> 전통적인 텍스트 버튼(`<button>`) 컴포넌트가 홈 화면에는 명시적으로 드러나지 않는다. 대신 **카드 전체가 클릭 영역이자 CTA 역할**을 하는 "카드형 버튼" 패턴이 지배적이다.

```html
<a href="/auction/intro/cleaning" class="card-cta">
  <div class="title">입주 청소</div>
  <div class="desc">새집 입주 전<br/>전문 청소</div>
</a>
```

| Variant | background | radius | padding | hover |
|---|---|---|---|---|
| 카드형 CTA (대) | `#FFFFFF` | `14px` | `16px 15px` | bg `#FAFAFA`, `0.2s ease` |
| 카드형 CTA (소, 아이콘) | `#FFFFFF` | `~11px` | `9px` | bg `#FAFAFA` |
| 배너형 CTA | `#FFFFFF` 또는 그라디언트 | `14px` | `18px 14px` | 내부 이미지 `scale(1.075)` |

### Badges

```html
<div class="badge">3.75평 기준</div>
```

- background: `#FFFFFF`
- color: 기본 `#222` / 강조 `#3E7EFF`
- radius: `8px`
- padding: `3px 12px`
- font-size: `12px (0.75rem)`, weight `500`
- shadow: `0px 0px 5px 0px #00000040`

### Cards & Containers

```html
<section class="card" aria-labelledby="...">
  <a href="/helloipju-guide"> ... </a>
</section>
```

- bg: `#FFFFFF`
- border: 없음
- radius: `8~14px` (용도별, §08 참조)
- padding: `9~20px`
- shadow: `rgba(0,0,0,0.02)`(리스트) ~ `rgba(0,0,0,0.1)`(강조 카드)
- hover: bg `#FAFAFA` 또는 내부 이미지 확대

### Navigation

**상단 헤더**
```html
<header class="header">
  <svg class="logo" aria-label="헬로입주 로고">...</svg>
</header>
```
- height: `60px`, position `fixed`, bg `#F5F5F5`, padding `18px 20px`
- 로고: SVG `90×28`, brand color `#3E7EFF` (텍스트) + 그라디언트(아이콘)

**하단 탭바**
```html
<nav class="bottom-nav" aria-label="메인 네비게이션">
  <ul>
    <li class="active"><!-- icon + label --></li>
    ...
  </ul>
</nav>
```
- position: `fixed; bottom:0`, bg `#FFFFFF`, radius `8px 8px 0 0`
- shadow: `0px 0px 12px rgba(0,0,0,0.06)`
- active color: `#3E7EFF` (아이콘 + 텍스트 동시 적용)
- 5개 아이템, 각 `width:20%`

### Inputs & Forms
> N/A — 홈 화면(`index.html`) 안에는 텍스트 입력 필드가 존재하지 않는다. 검색/폼이 있는 다른 페이지에서 별도 확인 필요.

### Hero Section
> N/A(전통적 hero 없음) — §11 Hero 참조. 상단 가이드 배너 + 강조 카피 + 서비스 그리드가 그 역할을 대체한다.

---

## 15. Drop-in CSS

```css
/* 헬로입주 — copy into your root stylesheet */
/* ⚠️ 이 prefix(--helloipju-*)는 원본 사이트에 존재하는 토큰이 아니라
   이식 편의를 위해 이 문서에서 새로 부여한 이름입니다. */
:root {
  /* Fonts */
  --helloipju-font-family: "Pretendard", -apple-system,
    BlinkMacSystemFont, system-ui, sans-serif;
  --helloipju-font-weight-normal: 400;
  --helloipju-font-weight-bold: 700;

  /* Brand */
  --helloipju-brand: #3E7EFF;
  --helloipju-brand-gradient-end: #2DA395;
  --helloipju-focus-ring: #3496F3;

  /* Surfaces — 3단 레이어 필수 */
  --helloipju-bg-outer: #FAFAFC;
  --helloipju-bg-content: #F5F5F5;
  --helloipju-surface: #FFFFFF;
  --helloipju-surface-hover: #FAFAFA;

  /* Text */
  --helloipju-text: #222222;
  --helloipju-text-strong: #171717;
  --helloipju-text-muted: #999999;
  --helloipju-text-subtle: #AAAAAA;

  /* Border */
  --helloipju-border: #DEE2E6;

  /* Key spacing */
  --helloipju-space-sm: 8px;
  --helloipju-space-md: 14px;
  --helloipju-space-lg: 20px;

  /* Radius */
  --helloipju-radius-sm: 10px;
  --helloipju-radius-md: 14px;
}
```

---

## 16. Tailwind Config

```js
// tailwind.config.js — 헬로입주
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#3E7EFF',
          gradientEnd: '#2DA395',
        },
        surface: {
          outer: '#FAFAFC',
          content: '#F5F5F5',
          card: '#FFFFFF',
          hover: '#FAFAFA',
        },
        text: {
          DEFAULT: '#222222',
          strong: '#171717',
          muted: '#999999',
          subtle: '#AAAAAA',
        },
      },
      fontFamily: {
        sans: ['Pretendard', '-apple-system', 'system-ui'],
      },
      fontWeight: {
        normal: '400',
        bold: '700',
      },
      borderRadius: {
        sm: '10px',
        md: '14px',
        pill: '9999px',
      },
      boxShadow: {
        sm: '0 4px 14px 0 rgba(0,0,0,0.02)',
        md: '0 4px 24px 0 rgba(0,0,0,0.08)',
        lg: '0px 4px 15px 0px rgba(0,0,0,0.1)',
      },
      screens: {
        sm: '500px',
        md: '800px',
        lg: '1200px',
      },
    },
  },
};
```

---

## 17. Agent Prompt Guide

### Quick Color Reference

| Role | Token | Hex |
|---|---|---|
| Brand primary | `--helloipju-brand` | `#3E7EFF` |
| Brand gradient end | `--helloipju-brand-gradient-end` | `#2DA395` |
| Background (outer) | `--helloipju-bg-outer` | `#FAFAFC` |
| Background (content) | `--helloipju-bg-content` | `#F5F5F5` |
| Surface (card) | `--helloipju-surface` | `#FFFFFF` |
| Text primary | `--helloipju-text` | `#222222` |
| Text muted | `--helloipju-text-muted` | `#999999` |
| Border | `--helloipju-border` | `#DEE2E6` |
| Success | N/A | 발견되지 않음 — 지어내지 않음 |
| Error | N/A | 발견되지 않음 — 지어내지 않음 |

### Example Component Prompts

#### Card Component
```
헬로입주 스타일 카드 컴포넌트를 만들어줘.
- 배경: #FFFFFF (부모 배경은 #F5F5F5여야 카드가 떠 보임), border 없음
- radius: 14px (대형) 또는 10px (리스트형)
- padding: 16px 15px (대형) 또는 20px (리스트형)
- shadow: 0 4px 12px rgba(0,0,0,0.04) (대형) 또는 0 4px 14px rgba(0,0,0,0.02) (리스트형, 더 옅게)
- hover 시: background-color #FAFAFA, transition 0.2s ease
- 제목: Pretendard 16px weight 700 color #373A40 letter-spacing 0.8px
- 설명: Pretendard 12px weight 500 color #83848B letter-spacing 0.6px
```

#### Badge
```
헬로입주 스타일 배지를 만들어줘.
- font: Pretendard 12px weight 500
- padding: 3px 12px, radius: 8px
- 배경: #FFFFFF, shadow: 0px 0px 5px 0px #00000040 (border 없음)
- 텍스트: 기본 #222222 또는 강조 #3E7EFF
```

#### Bottom Navigation
```
헬로입주 스타일 하단 탭바를 만들어줘.
- position: fixed, bottom: 0, width: 100%, max-width: 580px
- 배경: #FFFFFF, radius: 8px 8px 0 0
- shadow: 0px 0px 12px 0px rgba(0,0,0,0.06)
- 5개 탭, 각 width: 20%, 아이콘 + 12px 라벨
- active 탭: color #3E7EFF (아이콘+텍스트 동일 색)
- inactive 탭: color #222222 또는 #999999
```

#### Section Header
```
헬로입주 스타일 섹션 헤더를 만들어줘.
- 소제목: Pretendard 14px weight 500 color #666666
- 타이틀: Pretendard 16px weight 700 (h2 요소, 라이브러리 기본 26px를 16px로 강제 축소)
- "전체보기" 화살표: 우측 정렬, 50×50px 클릭 영역, color #222222
```

### Iteration Guide

- **색상 변경 시**: raw hex 직접 대입해도 무방하다 — 이 사이트 자체가 semantic token 없이 raw hex를 쓴다. 단, 배경은 반드시 3단 레이어(`#FAFAFC/#F5F5F5/#FFFFFF`) 규칙을 지킬 것.
- **폰트 변경 시**: `Pretendard` weight `400`이 기본. `700`은 카드 타이틀/강조 카피에만. `800`은 로드되어 있으나 실사용 근거 없음 — 임의로 쓰지 말 것.
- **여백 조정 시**: 엄격한 배수 그리드가 아니므로 `7px`, `9px`, `15px` 같은 값도 허용된다. 다만 카드 padding은 §07 표의 실측값을 그대로 따를 것.
- **새 컴포넌트 추가 시**: radius `8~14px` 범위, shadow는 중요도에 따라 opacity `0.02~0.1` 사이에서 단계적으로 선택.
- **반응형**: `500 / 800 / 1200px` 3개 breakpoint만 사용. 1200px 미만에서는 QR 패널을 절대 노출하지 말 것(1200px 전용).
- **다크 모드**: 이 사이트는 dark 테마 토큰이 없다. 다크 모드가 필요하면 새로 설계해야 하며, 이 문서의 값을 근거로 반전시키지 말 것.

---

## 18. DO / DON'T

### ✅ DO

- 배경은 3단 레이어로: `#FAFAFC`(wrapper) → `#F5F5F5`(콘텐츠) → `#FFFFFF`(카드).
- 브랜드 컬러 `#3E7EFF`는 로고, 활성 탭, 강조 텍스트, 배지 등 **포인트 요소**에만 사용.
- 카드는 border 없이 shadow만으로 구분하고, 중요도에 따라 그림자 opacity를 `0.02`(리스트)~`0.1`(강조) 사이에서 조절.
- 헤딩(h2)도 카드 본문과 비슷한 `16px weight 700`로 눌러서, 위계는 크기가 아니라 weight/color로 표현.
- 카드 전체를 클릭 영역(`<a>`)으로 만들어 "카드형 버튼" 패턴을 유지.
- 모바일 컨테이너는 `min-width:360px / max-width:580px`로 고정하고, 데스크톱에서도 이 폭을 그대로 유지.

### ❌ DON'T

- 배경을 `#FFFFFF` 하나로 통일하지 말 것 — 카드와 배경이 모두 흰색이면 입체감이 사라진다. 대신 배경은 `#F5F5F5`, 카드만 `#FFFFFF`.
- 텍스트를 `#000000`(순검정)으로 두지 말 것 — 본문은 `#222222`, 강조는 `#171717`/`#1A1A1A`를 쓴다.
- 브랜드 컬러 `#3E7EFF`를 큰 배경 면적에 flat하게 칠하지 말 것 — 이 사이트에서 파란색은 항상 포인트(로고/텍스트/배지)이지 배경이 아니다.
- `font-weight:800`을 임의로 쓰지 말 것 — `@font-face`에 로드는 되어 있지만 실제 CSS 어디에서도 사용되지 않는다(확인된 사실).
- Success/Error 색상을 임의로 지어내지 말 것 — 홈 화면 CSS에서 발견되지 않았다. 필요하면 실제 폼/에러 페이지를 별도로 fetch해서 확인할 것.
- 카드 radius를 `16px` 이상의 큰 값으로 확장하지 말 것 — 이 사이트의 최대 카드 radius는 `14px`이다.
- 1200px 미만 화면에서 좌측 QR 패널을 노출하지 말 것 — 이는 데스크톱 전용(1200px+) 요소다.
