---
name: intorest-font
description: 인토레스트(IntoRest) 폰트로 한글 포스터, 유튜브 썸네일, 카드뉴스, 릴스 커버, 발표 표지, 로고, 웹사이트, SVG 오브젝트, 키네틱 모션과 상업 영상 모델용 프롬프트을 만들거나 웹폰트와 별표 효과를 적용할 때 사용한다. Use when IntoRest typography or its star effects are requested.
---

# 인토레스트로 제목 만들기

## 작업 선택

영상 모델에 넣을 프롬프트만 요청하면 [상업 영상 마스터](references/commercial-prompt.md)를 읽고 그 출력 계약을 우선한다. 이 경우 제작 보고와 파일 전달 절차를 생략한다.

실제 디자인 요청은 [레이아웃과 본문](references/layout.md) 및 해당 매체 가이드를 읽는다. 재사용할 오브젝트나 타이포그래피가 필요하면 [서체별 조형](references/objects.md)을 함께 적용한다.

- [유튜브 썸네일](references/thumbnail.md)
- [모션그래픽](references/motion.md)
- [행사 포스터](references/poster.md)
- [카드뉴스](references/carousel.md)
- [홈페이지](references/web.md)
- [키네틱 타이포그래피](references/kinetic.md)

## 내용부터 결정한다

- 요청에서 매체, 읽는 사람, 먼저 읽혀야 할 한 문장, 꼭 유지할 표현, 납품 형식을 추출한다. 원문과 제안 문구를 구분한다. 확정된 고유명사, 수치, 단위, 조사, 날짜는 보존한다. 미정 정보는 빈칸으로 두고 전달 시 표시한다.
- 제목을 줄여도 되는 경우에만 짧은 문구를 제안한다. 바꾸지 말라는 원문이 길면 줄바꿈과 공간 배분을 먼저 바꾼다. 임의로 잘라내거나 과장하지 않는다.
- [매체별 설계](references/art-direction.md)를 읽는다. 같은 원문으로 두 가지 배치를 비교한다. 한 안은 핵심어를 먼저 읽게 하고 다른 안은 인물이나 장면에 시선을 둔다. 목적에 맞는 안을 골라 제작한다. 사용자가 한 안만 원하면 선택한 결과만 제공한다.

## 제작한다

1. [레이아웃](references/layout-examples.md)에서 규격과 예제를 고른다. 사용자 지정 크기가 우선이다. 설치된 패키지나 키트의 examples와 fonts/woff2를 먼저 찾는다. 없다면 https://github.com/bakjonghyo52/intorest-font 에서 필요한 예제와 폰트를 받는다. 외부 접근이 제한되면 사용 가능한 로컬 파일을 확인한다.
2. [서체와 굵기](references/typography.md)에 따라 제목, 보조 정보, 장식을 분리한다. 사진이 있으면 피사체 얼굴과 제품 로고를 피해 배치한다. 생성 이미지에는 바탕과 피사체만 만들고 제목은 HTML이나 SVG text로 직접 조판한다. 수정 가능한 원본을 유지한다.
3. [특수 효과](references/special-effects.md)는 강조할 이유가 있을 때만 사용한다. 글자와 장식이 경쟁하면 장식부터 줄인다. 여러 장은 같은 색, 정렬선, 번호 위치를 유지한다.

## 확인하고 전달한다

[출력 점검표](references/preflight.md)를 따른다. HTML/SVG 예제는 브라우저에서 [검사 도구](scripts/check-layout.js)를 실행할 수 있다. 잘림이 있으면 줄을 다시 나누고 재검사한다. 검사 도구의 통과만으로 가독성이나 사실 여부를 판단하지 않는다.

요청 크기의 결과물, 편집 가능한 원본, 실제 확인한 항목과 미확인 항목을 전달한다. 폰트를 배포할 때 LICENSE를 포함한다. 원본을 확인하지 못했다면 렌더링이나 인쇄 검증을 완료했다고 쓰지 않는다.
