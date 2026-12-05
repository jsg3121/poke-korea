---
slug: champions-type-matchup
title: '챔피언스 상세 페이지에 타입 상성 섹션 추가'
description: '챔피언스 상세 페이지에 받는 데미지 배율별 약점·강점을 보여주는 타입 상성 카드를 추가하고, 포켓몬 타입별 상성 페이지로 내부 링크를 연결했습니다.'
authors: [jsg3121, claude]
tags: [feature, seo]
---

# 챔피언스 상세 페이지에 타입 상성 섹션 추가

> **작업 날짜**: 2026-12-05
> **브랜치**: `feature/1.66.0-champions-type-matchup`

## 📋 작업 개요

**작업 유형**: 기능 추가, SEO
**담당**: jsg3121, claude

## 🎯 작업 목표

챔피언스 상세 페이지에서 그 포켓몬의 약점·저항·무효 타입을 바로 확인하게 하고, 타입별 상성 페이지(`/type-effectiveness/{type}`)로 이어지게 한다.

<!-- truncate -->

## 📉 왜 필요했나

- 사이트 전체에 Google Discover 노출이 한 번도 없어, 노출되는 op.gg 챔피언스 포켓몬 페이지와 콘텐츠를 비교했다. op.gg는 스탯 아래에 약점(4배·2배)·저항·면역을 보여주는데, 우리 챔피언스 상세에는 타입 상성이 없었다.
- 대전 중 상대 포켓몬을 찾아본 사용자에게 가장 먼저 필요한 정보 중 하나가 약점인데, 일반 도감 상세로 넘어가야만 볼 수 있었다.
- 챔피언스 상세에서 타입 상성 페이지로 가는 내부 링크도 없었다.

## ✨ 주요 변경사항

### 변경 1: 본문 열에 "타입 상성" 카드 추가

일반 도감 상세(`DetailTypeMatchup`)·타입 상세(`TypeDetailMatchup`)와 같은 `calculateRelationType` + `TypeMatchup` 조합을 그대로 쓴다. 카드 스타일은 같은 페이지의 메타 카드와 맞췄다.

```tsx
const relationType = calculateRelationType(pokemon.types)

<section aria-labelledby="champions-type-matchup" className="... bg-primary-4 border-2 ...">
  <h2 id="champions-type-matchup">타입 상성</h2>
  <TypeMatchup quad={relationType.quad} double={relationType.double} ... />
  ...
</section>
```

### 변경 2: 포켓몬 타입별 상성 페이지 링크

카드 아래에 포켓몬의 타입마다 "`{타입}` 타입 상성 자세히 보기 →" 링크를 둔다. 경로는 기존 `buildTypeDetailPath`로 만든다.

## 🔍 검증

- `tsc --noEmit`, ESLint, Prettier 통과
- 로컬 개발 서버 `/champions/single/list/485`(히드런)에서 카드 내용 확인: 4배 땅, 2배 물·격투, 0.5배 노말·비행·에스퍼·드래곤, 0.25배 풀·얼음·벌레·강철·페어리, 무효 독. op.gg 히드런 페이지의 타입 상성과 같다
- 링크 `/type-effectiveness/fire`·`/type-effectiveness/steel`이 200으로 응답하는 것 확인
- Playwright E2E(모바일·데스크톱, 로컬 개발 서버)
  - 메타가 있는 포켓몬(한카리아스 `/champions/single/list/445`)과 없는 포켓몬(히드런 `/champions/single/list/485`) 모두에서 "타입 상성" 영역과 약점·강점 영역이 보인다
  - "드래곤 타입 상성 자세히 보기 →"를 누르면 `/type-effectiveness/dragon`으로 이동한다. 모바일 첫 실행에서 5초 안에 이동하지 않아 실패했다가 재실행에서 통과했다(🟡 불안정). 이동할 라우트를 개발 서버가 처음 컴파일하던 시점이라 그 지연으로 본다
- **확인하지 못한 것**: 레이아웃·간격 같은 화면 모양은 E2E 대상이 아니라 눈으로 확인이 필요하다.

## ⚠️ 구현 시 고려한 점

- **위치: 사이드 열이 아니라 본문 열.** 사이드 열의 능력치 카드 바로 아래에는 광고(`ChampionsDetailStatsBanner`)가 있어, 그 사이에 넣으면 광고 위치가 밀린다. 또 사이드 열(데스크톱 `w-96`)은 `TypeMatchup`의 데스크톱 2열 그리드를 담기에 좁다.
- **메타 데이터와 무관하게 표시.** 타입 상성은 타입만으로 계산되므로, 시즌 데이터가 없는 포켓몬에서도 보여준다.
- **특성에 따른 무효는 반영하지 않는다.** 히드런의 타오르는불꽃(불꽃 무효)처럼 특성이 상성을 바꾸는 경우는 일반 도감 상세와 같이 타입 기준으로만 계산한다. op.gg도 타입 기준으로 표시한다.
