# 홈페이지에 적용하기

기존 디자인 시스템과 사용자 과업을 먼저 확인한다. 첫 화면은 하나의 h1과 행동 링크를 중심으로 조판한다. 본문과 입력 요소는 시스템 고딕 또는 설치된 본문용 서체를 사용한다. 장식은 별도 SVG로 두고 aria-hidden을 적용한다. 제목을 이미지로만 제공하지 않는다.

```css
.hero-title {
  font: 500 clamp(2.25rem, 7vw, 7rem)/1.12 IntoRest, sans-serif;
  font-synthesis: none;
  word-break: keep-all;
  overflow-wrap: anywhere;
  text-wrap: balance;
  padding-inline-end: .2em;
}
.copy { font: 400 1rem/1.65 Pretendard, system-ui, sans-serif; max-width: 38em; }
@media (prefers-reduced-motion: reduce) {
  .hero-object { animation: none; transform: none; }
}
```

웹폰트 설치법은 typography.md를 참고한다. 첫 화면에 실제로 쓰는 한 굵기만 우선 로드를 검토한다. 폰트 로드 전후 줄 수와 버튼 이동을 비교한다. 320, 768, 1440px와 200% 확대에서 가로 스크롤, 고정 메뉴에 가려지는 앵커와 키보드 포커스를 검사한다. 일반 본문 명암비 4.5대 1을 목표로 삼는다. 텍스트 입력이나 다운로드가 애니메이션 완료에 의존하지 않게 한다.
