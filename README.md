# 인토레스트 (IntoRest) · PPT 표지·행사 포스터·로고용 무료 한글 제목 폰트. 기본체와 바른체 각 5굵기

먼 거리에서 읽을 행사명에는 바른체 600, 속도감 있는 영상 제목에는 기울어진 기본체 500을 써 보세요. 한글과 영문 대문자, 숫자의 높이가 맞아 ‘밤 11시 AI’처럼 섞어 쓰기 좋습니다.

Korean display font for slides, posters and logos. Slanted and upright, five weights each. All ten webfonts cover 11,172 modern Hangul syllables. MIT licensed for commercial use.

[직접 입력해 보기](https://intorest.tech/font.html) · [Windows·macOS용 TTF 받기](https://github.com/bakjonghyo52/intorest-font/releases/download/v7.100/IntoRest-v7.100-TTF.zip) · [npm 패키지](https://www.npmjs.com/package/intorest-font) · [MIT 원문](https://github.com/bakjonghyo52/intorest-font/blob/main/LICENSE)

**협업 문의**　[bak@intorest.tech](mailto:bak@intorest.tech)

**상업 작업에도 무료인가요?** 개인과 기업 모두 광고, 영상, 인쇄물에 무료로 사용할 수 있습니다. 파일이나 주요 부분을 재배포할 때는 저작권 표시와 MIT 허가문을 포함하세요.

**무엇을 설치하나요?** PowerPoint·Figma 등에서 글꼴을 고르려면 TTF를 설치하세요. 웹 프로젝트에는 WOFF2와 CSS가 들어 있는 npm 패키지를 사용하세요. npm 설치로 컴퓨터의 글꼴 목록이 바뀌지는 않습니다.

## 웹에서 바로 쓰기

```sh
npm install intorest-font
```

CSS를 처리하는 번들러에서 앱 진입 파일에 한 번 추가합니다. Next.js App Router에서는 `app/layout.tsx`에 넣으세요.

```js
import 'intorest-font/fonts/woff2/intorest.css'
```

```css
.headline {
  font-family: "IntoRest", sans-serif;
  font-weight: 600;
  font-style: normal;
  font-synthesis: none;
}
```

일반 HTML에서는 다음 한 줄을 `<head>`에 넣고 제목에 `class="headline"`과 위 CSS를 적용하세요.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/intorest-font@7.100.0/fonts/woff2/intorest.css">
```

글꼴이 보이지 않으면 CSS의 정확한 family 이름과 WOFF2 요청 성공 여부를 확인하세요. 직접 호스팅할 때는 CSS와 폰트의 상대 경로를 유지하세요.

기본체는 `IntoRest`, 바른체는 `IntoRestUpright`입니다. 두 서체 모두 200·300·400·500·600의 고정 굵기를 제공합니다. 기본체에 이미 12° 기울기가 있어 이탤릭을 추가할 필요가 없습니다.

## 한글 제목 폰트는 어떻게 고르나요?

| 필요한 화면 | 추천 서체 | 먼저 해 볼 설정 |
|---|---|---|
| 발표 표지, 브랜드 로고, 행사 포스터 | [인토레스트](https://github.com/bakjonghyo52/intorest-font) | 기본체 500 또는 바른체 600으로 한글·영문·숫자 정렬 확인 |
| 좁은 메뉴판, 가격표, 간판 | [딸깍](https://github.com/bakjonghyo52/ttalkkak-font) | 기둥 500으로 가장 긴 상품명과 가격을 한 줄에 배치 |
| 게임 타이틀, 자수, 별무늬 그래픽 | [별땀](https://github.com/bakjonghyo52/byeolttam-font) | 픽셀 또는 스티치 400으로 짧은 제목을 크게 표시 |

세 제품 모두 제목용입니다. 긴 설명이나 작은 표 안에는 Pretendard 또는 Noto Sans KR 같은 본문체를 권합니다.

[웹폰트 · npm](https://www.npmjs.com/package/intorest-font) · [설치용 서체](https://github.com/bakjonghyo52/intorest-font/releases/latest) · [디자인 키트](https://github.com/bakjonghyo52/intorest-design-kit) · [AI 스킬](https://github.com/bakjonghyo52/intorest-skill)

## 15초 모션 포스터 · 별을 찍다

[![별표가 쌍별과 팡으로 바뀌고 검정과 파랑 두 가지 행사 포스터로 이어지는 영상 보기](https://raw.githubusercontent.com/bakjonghyo52/intorest-font/main/docs/star-type.jpg)](https://intorest.tech/font.html#motion)

`*`를 입력하면 별 하나가, `*+*`를 입력하면 쌍별이 나타납니다. `*!`로 별이 터지는 순간부터 다섯 굵기가 포스터의 인상을 어떻게 바꾸는지 음악과 함께 감상해 보세요.

[▶ 영상 재생](https://intorest.tech/font.html#motion) · [MP4 원본 다운로드](https://github.com/bakjonghyo52/intorest-font/raw/refs/heads/main/docs/IntoRest-Star-Type-Music.mp4)

![인토레스트의 별, 쌍별, 팡 기호와 두 디자이너의 GitHub 아이디](https://raw.githubusercontent.com/bakjonghyo52/intorest-font/main/docs/star-glyphs.svg)

## 행사 포스터 예시 · 별 보러 가는 밤

![검은 포스터의 굵고 반듯한 두 줄 제목과 파란 포스터의 가늘고 기울어진 제목을 비교한 인토레스트 한글 포스터 두 장](https://raw.githubusercontent.com/bakjonghyo52/intorest-font/main/docs/intorest-korean-event-posters.svg)

같은 행사 제목과 일시를 두 방식으로 배치했습니다. 작은 글씨는 두 포스터 모두 바른체 Regular로 맞췄습니다.

- **왼쪽 · 바른체 SemiBold 600** — 멀리서도 제목이 먼저 보이도록 ‘별보러’와 ‘가는밤’을 세 글자씩 같은 폭으로 쌓았습니다. 날짜와 장소는 왼쪽 위에 모았습니다.
- **오른쪽 · 기본체 ExtraLight 200** — ‘별 보러’와 ‘가는 밤’의 시작점을 엇갈리게 두고, 제목 아래에 쌍별을 넣었습니다. 여백이 넓은 지면에서 얇은 획과 기울기가 드러납니다.

## PPT 발표 표지와 한글 로고 예시

![파란 발표 슬라이드의 ‘오래 남을 이야기’ 제목과 기본체·바른체로 쓴 ‘밤산책’ 로고 두 가지](https://raw.githubusercontent.com/bakjonghyo52/intorest-font/main/docs/intorest-presentation-logo.svg)

### 발표 슬라이드

‘오래 남을 이야기’는 기본체 Regular 400으로 두 줄에 나눴습니다. 작은 ‘브랜드 소개’는 바른체 Light 300으로 놓아 발표 주제와 보조 문구를 구분했습니다.

### 브랜드 로고

‘밤산책’은 두 시안 모두 Medium 500입니다. 같은 글자와 굵기에서 기울기만 달리해 이름의 인상을 비교할 수 있습니다. 끝에 붙인 별은 이 서체의 별표(`*`)입니다.

## 기본체와 바른체의 다섯 가지 굵기

![‘별이 빛나는 밤’을 기본체와 바른체로 나란히 쓴 굵기 견본. 위에서 아래로 ExtraLight부터 SemiBold까지 획이 굵어집니다.](https://raw.githubusercontent.com/bakjonghyo52/intorest-font/main/docs/specimen.svg)

| 굵기 | CSS font-weight | 추천 용도 |
| --- | --- | --- |
| ExtraLight | 200 | 여백이 넓은 대형 포스터 |
| Light | 300 | 슬라이드 부제목 |
| Regular | 400 | 발표 제목, 행사 날짜와 장소 |
| Medium | 500 | 짧은 브랜드 이름과 로고 |
| SemiBold | 600 | 멀리서 읽는 행사 제목과 간판 |

두 서체 모두 한글 완성형 11,172자, 영문, 숫자, 기호를 지원합니다. [폰트 체험 페이지](https://intorest.tech/font.html#weights)에서 굵기를 비교하고 직접 입력하는 칸에 `*+*`와 `*!`를 입력하면 쌍별과 팡 기호를 볼 수 있습니다.

## 다운로드와 설치

| 사용 환경 | v7.100 배포 파일 | 구성 |
| --- | --- | --- |
| Windows · macOS | [설치용 TTF ZIP](https://github.com/bakjonghyo52/intorest-font/releases/download/v7.100/IntoRest-v7.100-TTF.zip) | [TTF 10종](https://github.com/bakjonghyo52/intorest-font/tree/main/fonts/ttf)과 라이선스 |
| 웹사이트 | [웹용 WOFF2 ZIP](https://github.com/bakjonghyo52/intorest-font/releases/download/v7.100/IntoRest-v7.100-Web.zip) | [WOFF2 10종과 CSS](https://github.com/bakjonghyo52/intorest-font/tree/main/fonts/woff2), 라이선스 |

### Windows와 macOS에 설치하기

1. TTF ZIP의 압축을 풀고 사용할 굵기를 선택합니다.
2. Windows에서는 파일을 오른쪽 클릭해 **설치**를 선택합니다. macOS에서는 서체 관리자에 파일을 추가합니다.
3. PowerPoint나 디자인 프로그램을 다시 열고 글꼴 목록에서 **인토레스트** 또는 **IntoRest**를 검색합니다.

### 직접 호스팅하기

웹용 ZIP의 내용을 사이트의 `/fonts/intorest/`에 넣습니다. [intorest.css](https://github.com/bakjonghyo52/intorest-font/blob/main/fonts/woff2/intorest.css)와 WOFF2 파일은 같은 폴더에 두세요.

```html
<link rel="stylesheet" href="/fonts/intorest/intorest.css">
```

### CSS에서 서체 선택하기

기본체는 `IntoRest`, 바른체는 `IntoRestUpright`로 지정합니다. 기본체에는 이미 기울기가 있어 `font-style: italic`을 추가할 필요가 없습니다.

```css
/* 기본체 · 발표 제목 */
h1 {
  font-family: "IntoRest", sans-serif;
  font-weight: 400;
}

/* 바른체 · 행사 포스터 제목 */
.poster-title {
  font-family: "IntoRestUpright", sans-serif;
  font-weight: 600;
}
```

## 라이선스와 제작자

| 항목 | 내용 |
| --- | --- |
| Created By | [@bbang-heeyeon](https://github.com/bbang-heeyeon), [@bakjonghyo52](https://github.com/bakjonghyo52) |
| [Contributors](https://github.com/bakjonghyo52/intorest-font/graphs/contributors) | [두 서체의 제작자 기록](https://github.com/bakjonghyo52/intorest-font/blob/main/AUTHORS.txt) |
| License | [MIT License 전문](https://github.com/bakjonghyo52/intorest-font/blob/main/LICENSE) |
| 주요 사용처 | 발표 슬라이드, 행사·전시 포스터, 브랜드 로고 |
| 상업적 이용 | 개인과 기업 모두 홍보물, 광고 영상, 인쇄물 등에 무료로 사용할 수 있습니다. |
| 수정 및 재배포 | 폰트 파일을 수정하거나 재배포하고 판매할 수 있습니다. 파일의 사본이나 주요 부분을 배포할 때 저작권 표시와 MIT 허가문을 함께 포함해 주세요. |

[공식 사용 안내](https://intorest.tech/font.html#license) · [버전 기록](https://github.com/bakjonghyo52/intorest-font/blob/main/CHANGELOG.md) · [최신 릴리스](https://github.com/bakjonghyo52/intorest-font/releases/latest) · [문의](mailto:bak@intorest.tech)

## IntoRest — Free Korean display font

IntoRest is a Korean display typeface for posters, presentation titles and logos. Choose between a 12° slant and an upright design, each in five weights from ExtraLight to SemiBold. All ten fonts cover 11,172 modern Hangul syllables. Commercial use is permitted under the [MIT License](https://github.com/bakjonghyo52/intorest-font/blob/main/LICENSE).

[Download TTF and WOFF2](https://github.com/bakjonghyo52/intorest-font/releases/latest) · [Try IntoRest online](https://intorest.tech/font.html)

Copyright © 2026 IntoRest

## 키트와 AI 스킬은 어디에 있나요?

- [디자이너용 키트](https://github.com/bakjonghyo52/intorest-design-kit)에서 10가지 무드의 3D 포스터, 썸네일, 카드뉴스 표지와 SVG를 받으세요.
- [인토레스트 디자인 스킬](https://github.com/bakjonghyo52/intorest-skill)의 설치 이름은 `intorest-design`입니다. npm과 별도로 설치합니다.
- 이 저장소의 `kit/`, `skills/intorest-font/`와 v7.100 릴리스에 보관된 키트·스킬은 이전 구성입니다. 현재 작업에는 위 두 전용 저장소를 사용하세요.

### 기존 편집 예제

![별자리 관측회 포스터, AI 소식 카드뉴스, 클릭을 부르는 썸네일](https://raw.githubusercontent.com/bakjonghyo52/intorest-font/main/assets/previews/gallery.png)

| 결과물 | 규격 | 편집 파일 |
|---|---|---|
| [유튜브 썸네일](https://github.com/bakjonghyo52/intorest-font/blob/main/assets/previews/youtube-thumbnail.png) | 1280×720 | [HTML](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/youtube-thumbnail.html) · [SVG](https://github.com/bakjonghyo52/intorest-font/blob/main/figma/youtube-thumbnail.svg) |
| [카드뉴스](https://github.com/bakjonghyo52/intorest-font/blob/main/assets/previews/instagram-carousel.png) | 1080×1350 | [HTML](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/instagram-carousel.html) · [SVG](https://github.com/bakjonghyo52/intorest-font/blob/main/figma/instagram-carousel.svg) |
| [릴스 커버](https://github.com/bakjonghyo52/intorest-font/blob/main/assets/previews/reels-cover.png) | 1080×1920 | [HTML](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/reels-cover.html) · [SVG](https://github.com/bakjonghyo52/intorest-font/blob/main/figma/reels-cover.svg) |
| [A3 포스터](https://github.com/bakjonghyo52/intorest-font/blob/main/assets/previews/poster.png) | A3 세로 | [HTML](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/poster.html) · [SVG](https://github.com/bakjonghyo52/intorest-font/blob/main/figma/poster.svg) |
| [발표 표지](https://github.com/bakjonghyo52/intorest-font/blob/main/assets/previews/presentation.png) | 1920×1080 | [HTML](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/presentation.html) · [SVG](https://github.com/bakjonghyo52/intorest-font/blob/main/figma/presentation.svg) |
| [로고](https://github.com/bakjonghyo52/intorest-font/blob/main/assets/previews/logo.png) | 1200×600 | [HTML](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/logo.html) · [SVG](https://github.com/bakjonghyo52/intorest-font/blob/main/figma/logo.svg) |
| [모션](https://github.com/bakjonghyo52/intorest-font/blob/main/assets/previews/motion.mp4) | 1080×1920 | [HTML](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/motion.html) · [SVG](https://github.com/bakjonghyo52/intorest-font/blob/main/figma/motion.svg) |

카드뉴스 [2장](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/carousel-02.html)과 [3장](https://github.com/bakjonghyo52/intorest-font/blob/main/examples/carousel-03.html)도 함께 제공합니다. 이 폰트 저장소를 내려받고 examples의 HTML을 브라우저로 여세요. 파일 안의 `<text>` 문구와 색상을 바꿀 수 있습니다. Figma에서는 figma 폴더의 SVG를 캔버스로 드래그하세요. 글자는 윤곽선이며 도형과 색을 편집할 수 있습니다. 문구를 다시 입력하려면 TTF를 설치하세요.
