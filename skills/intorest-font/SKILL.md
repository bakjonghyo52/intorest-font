---
name: intorest-font
description: 인토레스트(IntoRest) 폰트로 한글 포스터, 유튜브 썸네일, 카드뉴스, 릴스 커버, 발표 표지, 로고와 모션을 만들거나 웹폰트와 별표 효과를 적용할 때 사용한다. Use when IntoRest typography or its star effects are requested.
---

# 인토레스트로 제목 만들기

1. 게시 채널, 규격과 원문을 확인한다. 날짜나 가격을 임의로 만들지 않는다. 주제가 정해지면 [레이아웃](references/layout-examples.md)에서 가장 가까운 예제를 선택한다.
2. HTML 예제가 있으면 복사해 작업한다. 설치한 스킬만 있다면 https://github.com/bakjonghyo52/intorest-font 에서 해당 examples 파일과 fonts/woff2 폴더를 같은 구조로 받는다. 외부 접근이 불가능하면 로컬 폰트 경로를 확인한다. 기존 프로젝트에서는 이미 설치된 CSS를 우선한다.
3. [서체와 굵기](references/typography.md)를 선택한다. 생성 이미지 위에 제목을 얹을 때에는 이미지에 글자를 그리게 하지 말고 SVG text 또는 HTML로 원문을 조판한다.
4. 별이 필요하면 [특수 효과](references/special-effects.md)를 따른다. 하나의 강조 지점부터 시작한다.
5. 브라우저에서 document.fonts.ready를 기다린 뒤 실제 폰트 로딩, 글자 잘림, 줄바꿈, 축소 가독성을 검사한다. SVG에서는 각 text의 getBBox와 변환 행렬을 함께 확인한다. 모션은 시작, 중간, 마지막 프레임을 확인한다.
6. 편집 원본과 요청 규격의 결과물을 전달한다. 폰트를 함께 배포할 때 LICENSE도 포함한다. 렌더링을 확인할 수 없었다면 그 한계를 알린다.
