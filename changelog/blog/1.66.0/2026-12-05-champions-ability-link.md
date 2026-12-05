---
slug: champions-ability-link
title: '챔피언스 상세 인기 특성을 특성 상세 페이지로 연결'
description: '챔피언스 상세 페이지의 인기 특성 이름을 특성 상세 페이지(/ability/{id})로 연결해, 특성 효과를 확인할 수 있는 내부 링크를 추가했습니다.'
authors: [jsg3121, claude]
tags: [feature-improvement, seo]
---

# 챔피언스 상세 인기 특성을 특성 상세 페이지로 연결

> **작업 날짜**: 2026-12-05
> **브랜치**: `feature/1.66.0-champions-type-matchup`

## 📋 작업 개요

**작업 유형**: 기능 개선, SEO
**담당**: jsg3121, claude

## 🎯 작업 목표

챔피언스 상세 페이지의 "인기 특성" 목록에서 특성 이름을 눌러 그 특성의 효과를 볼 수 있게 한다.

<!-- truncate -->

## 📉 왜 필요했나

- 인기 특성 목록은 이름과 사용률만 보여줘서, 특성 효과를 알려면 따로 검색해야 했다. op.gg는 특성마다 설명을 함께 보여준다.
- 챔피언스 상세에서 특성 상세 페이지(`/ability/{id}`)로 가는 내부 링크가 없었다.

## ✨ 주요 변경사항

### 변경 1: `ChampionsMetaList` 항목에 선택값 `href`

`href`가 있으면 이름을 `IntentLink`로, 없으면 지금처럼 텍스트로 렌더한다. 인기 기술·인기 도구는 `href`를 넘기지 않으므로 그대로다.

```tsx
items: Array<{ name: string; usageRate: number; href?: string }>
```

### 변경 2: 인기 특성에 특성 ID를 이름으로 매칭

인기 특성 데이터(`meta.topAbilities`)에는 이름과 사용률만 있다. 이미 조회하는 `pokemon.abilities`(`abilityId`·`name`)와 이름으로 매칭해 `/ability/{abilityId}` 링크를 붙인다. 매칭되지 않으면 링크 없이 표시한다.

```tsx
const abilityIdByName = new Map(
  pokemon.abilities.map((ability) => [ability.name, ability.abilityId]),
)
const topAbilityItems = (meta?.topAbilities ?? []).map((ability) => {
  const abilityId = abilityIdByName.get(ability.name)
  return abilityId ? { ...ability, href: `/ability/${abilityId}` } : ability
})
```

## 🔍 검증

- `tsc --noEmit`, ESLint, Prettier 통과
- 이름 매칭: 운영 API에서 17마리 × 싱글·더블의 `topAbilities` 69건이 모두 `pokemon.abilities` 이름과 정확히 일치했다
- 링크 대상: 운영 `/ability/18`(타오르는불꽃)·`/ability/49`(불꽃몸)이 200으로 응답하고, 같은 `abilityId` 체계를 쓰는 것을 확인했다
- 같은 매핑 로직을 운영 데이터에 적용한 결과: 히드런 싱글 → `/ability/18`·`/ability/49`, 한카리아스 더블 → `/ability/24`·`/ability/8`
- Playwright E2E(모바일·데스크톱, 로컬 개발 서버)
  - 한카리아스 `/champions/single/list/445`에서 인기 특성 "까칠한피부"를 누르면 `/ability/{id}`로 이동하고 특성 제목이 보인다. 모바일 첫 실행에서 5초 안에 이동하지 않아 실패했다가 재실행에서 통과했다(🟡 불안정). 이동할 라우트를 개발 서버가 처음 컴파일하던 시점이라 그 지연으로 본다
  - 리자몽 `/champions/single/list/6`의 인기 특성 "맹화"가 `/ability/{id}` 링크로 렌더된다
- **확인하지 못한 것**: 밑줄 링크 스타일 같은 화면 모양은 E2E 대상이 아니라 눈으로 확인이 필요하다.

## ⚠️ 구현 시 고려한 점

- **특성 설명을 페이지에 넣지 않고 링크만 걸었다.** 설명은 특성 상세 페이지에 이미 있어 같은 문구가 사이트 안에 두 번 생기고, 어느 사이트에나 있는 일반 문구라 페이지 고유 콘텐츠로서 가치가 작다. 링크는 인기 기술·도구 목록과 같은 모양을 유지한다.
- **인기 기술·도구는 연결하지 않았다.** 인기 기술 데이터에는 기술 ID가 없고, 도구는 상세 페이지가 없다.
- 이름 매칭은 백엔드가 같은 특성 이름 표기를 쓴다는 전제에 기댄다. 표기가 달라지면 링크만 빠지고 화면은 깨지지 않는다.
