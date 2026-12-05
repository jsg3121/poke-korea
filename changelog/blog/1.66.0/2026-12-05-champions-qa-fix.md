---
slug: champions-qa-fix
title: '챔피언스 상세 링크 접근성 보완 및 브레드크럼 형식 표기 통일'
description: '1.66.0 릴리즈 전 QA에서 나온 타입 상성 링크 대비 미달과 신규 링크 포커스 표시 누락을 고치고, 챔피언스 홈·목록·티어 BreadcrumbList에도 싱글/더블 표기를 맞췄습니다.'
authors: [jsg3121, claude]
tags: [bug-fix, seo]
---

# 챔피언스 상세 링크 접근성 보완 및 브레드크럼 형식 표기 통일

> **작업 날짜**: 2026-12-05
> **브랜치**: `feature/1.66.0-qa-fix`

## 📋 작업 개요

**작업 유형**: 버그 수정, SEO
**담당**: jsg3121, claude

## 🎯 작업 목표

1.66.0 릴리즈 PR 전 QA 종합 검증(`qa-orchestrator`)에서 나온 차단 2건을 고치고, 같은 링크에 걸린 권장 2건과 브레드크럼 이름 불일치를 함께 정리한다.

<!-- truncate -->

## 📉 왜 필요했나

QA 종합 검증 판정이 "수정 필요"였다. 차단 항목은 이번 버전에서 새로 추가한 링크의 접근성 2건이다. 린트·포맷·타입 검사, 코드 리뷰, SEO 감사, E2E(흐름 5개 × mobile·desktop = 24회)에는 차단 항목이 없었다.

## ✨ 주요 변경사항

### 변경 1: 타입 상성 링크의 글자 대비 미달 (WCAG 1.4.3, 차단)

- **문제**: "드래곤 타입 상성 자세히 보기" 링크의 대비가 4.35:1로, 12~14px 일반 텍스트 기준 4.5:1보다 낮았다.
- **원인**: 카드 배경 `bg-primary-4`(#e0e7ec)에 글자 `text-primary-2`(#526D82)를 썼다.
- **수정**: 글자색을 `text-primary-1`(#27374D)로 바꿔 9.66:1로 올렸다. hover에서 `primary-2`로 바꾸면 다시 대비가 떨어지므로, hover는 색 대신 밑줄 굵기(`hover:decoration-2`)로 구분한다. 인기 특성 링크의 hover도 같은 이유(3.82:1)로 같은 방식으로 바꿨다.

### 변경 2: 신규 링크의 키보드 포커스 표시 누락 (WCAG 2.4.7, 차단)

- **문제**: Tab으로 인기 특성 링크와 타입 상성 링크에 가도 포커스 위치가 보이지 않았다.
- **원인**: 전역 CSS(`globals.css`)의 `:focus { outline-none }`이 브라우저 기본 포커스 링을 지운다. `HubLinkCard`·`SearchInput` 등은 `focus-visible:outline` 클래스로 되살리는데, 새 링크에는 없었다.
- **수정**: 두 링크에 같은 패턴을 추가했다. 밝은 카드 위라 색은 `outline-primary-1`이다.

```tsx
focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-1
```

### 변경 3: 타입 상성 링크의 화살표·터치 영역 (권장)

- 끝의 "→"를 스크린리더가 읽지 않도록 `<span aria-hidden="true">`로 감쌌다. 링크 이름은 "드래곤 타입 상성 자세히 보기"가 된다.
- 터치 영역이 글자 높이(16~20px)뿐이라 `inline-block py-1`을 더했다(WCAG 2.2 2.5.8 권장 24px).

### 변경 4: 챔피언스 홈·목록·티어 BreadcrumbList 이름 통일

- **문제**: 1.66.0 상세 페이지 작업(`champions-format-title`)으로 상세의 BreadcrumbList 2번째 항목이 "챔피언스 싱글/더블"이 됐다. 같은 URL(`/champions/{format}`)을 가리키는 홈·목록·티어 페이지는 "챔피언스"로 남아 있었다.
- **수정**: 세 페이지 모두 `챔피언스 ${getFormatShortLabel(formatSlug)}`로 맞췄다. 홈은 `getChampionsHomeJsonLd`에 상세와 같은 방식으로 `formatLabel`을 넘긴다.

| 페이지 | 변경 후 BreadcrumbList |
| --- | --- |
| `/champions/single` | 홈 › 챔피언스 싱글 |
| `/champions/double/list` | 홈 › 챔피언스 더블 › 도감 |
| `/champions/single/tier` | 홈 › 챔피언스 싱글 › 티어 리스트 |
| `/champions/double/list/445` | 홈 › 챔피언스 더블 › 포켓몬 도감 › 한카리아스 |

## 🔍 검증

- Prettier, ESLint, `tsc --noEmit` 통과
- 대비비는 WCAG 상대 휘도 공식으로 직접 계산했다. 수정 전 4.35:1, 수정 후 9.66:1이다.
- 로컬 개발 서버에서 위 4개 경로의 BreadcrumbList 이름과, 두 링크의 렌더된 class·`aria-hidden`을 확인했다.
- 수정 후 접근성 재검사(`a11y-check`)에서 이번 수정으로 생긴 문제는 0건이었다.
  - 전역 `:focus` 규칙보다 `focus-visible` 유틸리티가 우선 적용되는 것을 생성된 CSS로 확인했다.
  - 포커스 링 대비는 카드 배경에서 9.66:1, 목록 배경에서 8.48:1이다.
  - 타입 상성 링크 높이는 24px이다.
  - 실제 키보드 조작으로는 확인하지 못했다.

## 📌 참고 사항

QA에서 나왔지만 이번에 고치지 않은 항목이다.

- **원래 있던 접근성 문제**: 이번 diff 범위 밖이라 손대지 않았다.
  - 메타 카드 h3 4개에 상위 h2가 없다.
  - 배너 브레드크럼에 `aria-label`·`aria-current`가 없다.
  - 배너 브레드크럼의 타입 배경 대비가 부족하다.
  - 기존 링크에 포커스 표시가 없고, 하단 "일반 도감에서 자세히 보기"는 hover 때 글자가 배경색과 같아진다.
  - 1위가 아닌 사용률 숫자의 대비가 3.81:1이다.
- **타입 상성 설명 문구 대비**: `TypeMatchupSection`의 설명 문구(11px)가 4.35:1이다. 일반 도감 상세·타입 페이지에서 쓰던 기존 컴포넌트를 그대로 가져와 이번에 챔피언스 상세에도 보이게 됐다.
- **목록 3번째 항목 이름**: 목록 페이지는 "도감", 상세 페이지는 "포켓몬 도감"으로 같은 URL의 이름이 다르다. 1.66.0 이전부터 있던 차이라 그대로 두었다.
- **`formatSlug`·`formatLabel` 타입**: JSON-LD 함수가 둘을 따로 `string`으로 받아, 서로 맞지 않는 값을 넘겨도 타입 검사를 통과한다. `constants/`가 `utils/`를 새로 참조하지 않으려고 고른 방식이라 유지했다.
