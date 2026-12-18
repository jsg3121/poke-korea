---
slug: measurement
title: '측정 정비 — 이벤트 파라미터 source를 section으로 바꾸고 퀴즈 완료 이벤트 추가'
description: '이벤트 파라미터 source 값이 GA4 세션 유입원으로 찍혀 Unassigned가 생기던 문제를 피하려고 이름을 section으로 바꾸고, 핵심 행동 지표에 쓸 퀴즈 완료 이벤트를 추가했습니다.'
authors: [jsg3121, claude]
tags: [bug-fix, feature-improvement]
---

# 측정 정비

> **작업 날짜**: 2026-12-18
> **브랜치**: `feature/1.68.0-measurement`

## 📋 작업 개요

**작업 유형**: 버그 수정 / 기능 개선(분석 이벤트)
**담당**: jsg3121, Claude

## 🎯 작업 목표

- 유입 채널 지표에서 Unassigned를 없애 Direct 비중을 KPI로 쓸 수 있게 한다
- 퀴즈 완료를 이벤트로 남겨 핵심 행동 지표(주간 가치 실현 재방문자)와 퀴즈 결과 공유 기능의 공유율 분모로 쓴다

<!-- truncate -->

## 📉 왜 필요했나

### 이벤트 파라미터 값이 세션 유입원이 됐다

GA4 채널 조회(2026-11-19 ~ 12-16)에서 `type_calc`, `main_section`, `detail_section`이 세션 유입원으로 집계됐다. 세 값은 모두 우리 이벤트의 `source` 파라미터 값이다.

| 유입원          | 세션  |
| --------------- | ----- |
| type_calc       | 3,859 |
| main_section    | 438   |
| detail_section  | 97    |
| Unassigned 합계 | 4,637 |

Unassigned는 전체 87,691세션의 5.3%다. 원래 유입원(Direct·검색)을 잃은 세션이라 Direct 비중을 KPI로 쓸 수 없었다. 코딩 가이드가 "같은 페이지 안의 기능 구분에는 `source` 같은 파라미터를 쓴다"고 권하고 있어 규칙 자체가 원인이었다.

GA4 공식 문서는 유입원을 `campaign_*` 필드로 정한다고만 설명한다([트래픽 소스 측정기준](https://support.google.com/analytics/answer/11242870)). 일반 이벤트 파라미터 `source`가 유입원을 바꾸는 동작은 문서로 확인하지 못했다. 유입원 값과 파라미터 값이 정확히 일치한다는 데이터 관찰을 근거로 이름을 바꿨다.

### 퀴즈 완료를 셀 방법이 없었다

전송 중인 이벤트는 6종이고 퀴즈 관련 이벤트는 없었다. 그래서 핵심 행동 지표의 근사 기준선에서 퀴즈 이용자를 뺄 수밖에 없었다. 퀴즈 결과 공유 기능의 공유율도 분모가 없었다.

## ✨ 주요 변경사항

### 변경 1: 파라미터 이름 source → section

`use_name_search`, `go_section_view`, `go_section_link_click`의 파라미터 이름만 바꿨다. 값 집합은 그대로다. 컴포넌트 prop과 타입 이름은 GA4로 전송되지 않으므로 유지했다.

**변경 전**:

```ts
trackEvent('go_section_view', { source, types })
```

**변경 후**:

```ts
trackEvent('go_section_view', { section: source, types })
```

### 변경 2: quiz_complete 이벤트 추가

퀴즈 4종의 마지막 문항을 제출하는 시점에 한 번 보낸다. 렌더링이나 effect가 아니라 제출 핸들러에서 보내므로 화면이 다시 그려져도 중복 전송되지 않는다.

```ts
trackEvent('quiz_complete', {
  quiz_type: 'pokemon_type', // ability · silhouette · type_effectiveness
  score: countCorrectAnswers(newAnswers, questions),
  total: questions.length,
})
```

점수 계산은 `quiz.module`의 `countCorrectAnswers` 하나로 모았다. 홈 화면 퀴즈 팝업은 대상에서 뺐다. 지표 분모를 퀴즈 페이지 결과 화면 기준으로 맞추기 위해서다.

### 변경 3: 코딩 가이드 규칙 수정

`.claude/conventions/guides/coding.md` "분석 이벤트 전송"을 고쳤다.

- 기능 구분 파라미터는 `section`을 쓴다
- 유입 경로를 뜻하는 이름(`source`·`medium`·`campaign`·`term`·`content`, `campaign_`·`utm_` 접두사)은 파라미터로 쓰지 않는다

## 🔍 검증

- `tsc --noEmit`, ESLint, Prettier 통과
- 확인하지 않은 것
  - 운영 GA4 DebugView에서 `section` 파라미터가 유입원을 바꾸지 않는지
  - 배포 뒤 Unassigned 비중이 실제로 줄어드는지
  - `quiz_complete`가 BigQuery에 일 단위로 쌓이는지

## 📌 참고 사항

- GA4 콘솔에 `source`를 맞춤 측정기준으로 등록해 두었다면 `section`을 새로 등록해야 한다. 이 변경 전 데이터와는 이어지지 않는다
- 후속 관찰 대상
  - 배포 1~2주 뒤 Unassigned 비중이 5.3%에서 줄었는지
  - BigQuery에서 `quiz_complete` 일별 건수가 집계되는지
