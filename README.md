# 인토레스트 · IntoRest

[설치용 TTF 다운로드](https://github.com/bakjonghyo52/intorest-font/releases/download/v7.100/IntoRest-v7.100-TTF.zip) · [웹폰트 WOFF2 다운로드](https://github.com/bakjonghyo52/intorest-font/releases/download/v7.100/IntoRest-v7.100-Web.zip) · [직접 써보기](https://intorest.tech/font.html) · [변경 기록](CHANGELOG.md)

인토레스트는 발표 표지, 포스터, 로고에 크게 쓰는 한글 디스플레이 서체입니다. 한글과 영문 대문자, 숫자의 위아래 선을 맞춰 제목에 여러 문자를 섞어 쓸 수 있습니다.

![인토레스트 기본체와 바른체의 굵기별 비교](docs/specimen.svg)

## 두 가지 글자 모양과 다섯 가지 굵기

| 서체 | 특징 | CSS 글꼴 이름 |
| --- | --- | --- |
| 기본체 | 오른쪽으로 12도 기울어진 글자 | `IntoRest` |
| 바른체 | 수직으로 곧게 선 글자 | `IntoRestUpright` |

두 서체 모두 한글 11,172자, 영문, 숫자, 기호를 지원합니다. 200 ExtraLight, 300 Light, 400 Regular, 500 Medium, 600 SemiBold를 각각 별도 파일로 제공합니다.

## 설치하기

1. [릴리스](https://github.com/bakjonghyo52/intorest-font/releases/latest)에서 이름이 `TTF.zip`으로 끝나는 파일을 내려받아 압축을 풉니다.
2. Windows에서는 설치할 TTF 파일을 선택하고 마우스 오른쪽 버튼을 눌러 **설치**를 선택합니다. macOS에서는 서체 관리자에서 파일을 추가합니다.
3. 사용 중인 디자인 도구나 발표 프로그램을 다시 열고 인토레스트 또는 IntoRest를 검색합니다.

## 웹에서 사용하기

웹폰트 ZIP을 풀고 CSS와 WOFF2 파일을 같은 폴더에 둡니다. 아래 예시는 사이트의 `/fonts/intorest/`에 파일을 넣은 경우입니다.

```html
<link rel="stylesheet" href="/fonts/intorest/intorest.css">
```

```css
h1 {
  font-family: "IntoRest", sans-serif;
  font-weight: 600;
}

h2 {
  font-family: "IntoRestUpright", sans-serif;
  font-weight: 400;
}
```

## License

개인과 기업 모두 상업적 작업에 무료로 사용할 수 있습니다. 폰트 파일을 수정하거나 재배포할 때는 [MIT License](LICENSE)의 저작권 표시와 허가문을 포함해 주세요.

Created by Bbang.hee yeon, jonghyobak
Copyright © 2026 IntoRest · [문의](mailto:bak@intorest.tech)

---

IntoRest is a Korean display typeface for presentations, posters and logos. The release includes two styles in five weights each, with full modern Hangul syllable coverage. [Download desktop and web fonts](https://github.com/bakjonghyo52/intorest-font/releases/latest).
