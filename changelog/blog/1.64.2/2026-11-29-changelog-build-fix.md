---
slug: changelog-build-fix
title: '1.64.1 changelog 빌드 오류 수정'
description: '1.64.1 changelog 본문의 MDX 표현식 때문에 깨진 changelog 빌드를 고치고, 커밋 전에 build:docs 통과를 확인하는 절차를 가이드에 추가한 작업'
authors: [jsg3121, claude]
tags: [bug-fix, docs]
---

# 1.64.1 changelog 빌드 오류 수정

> **작업 날짜**: 2026-11-29
> **브랜치**: `feature/1.64.2-changelog-build-fix`

## 📋 작업 개요

**작업 유형**: 버그 수정 / 문서
**담당**: jsg3121, Claude

## 🎯 작업 목표

main에서 실패하는 changelog 빌드를 복구하고, 같은 실수가 PR 전에 걸러지도록 절차를 보강한다.

<!-- truncate -->

## 📉 왜 필요했나

1.64.1 changelog 본문에 `{타입} 타입이`를 백틱 없이 적었다. MDX는 코드 밖의 중괄호를 JSX 표현식으로 해석하므로 정적 생성 단계에서 다음 오류로 빌드가 실패했다.

```text
Error: Can't render static file for pathname "/changelog/go-mobile-ui"
[cause]: ReferenceError: 타입 is not defined
```

가이드의 "MDX 주의사항"에 이미 규칙이 있었지만 작성 절차에 빌드 확인 단계가 없었다. 그래서 PR 검증 옵션(정적 분석·E2E)으로는 잡히지 않았다.

## ✨ 주요 변경사항

### 변경 1: 1.64.1 changelog의 MDX 표현식 수정

**변경 전**:

```md
조사(이/가)가 달라지지 않도록 "{타입} 타입이" 형태로 고정했다.
```

**변경 후**:

```md
조사(이/가)가 달라지지 않도록 `{타입} 타입이` 형태로 고정했다.
```

### 변경 2: changelog 가이드에 빌드 확인 절차 추가

`.claude/conventions/guides/changelog.md`의 "로그 작성 시점"에 4번 항목을 추가했다. 커밋 전에 `npm run build:docs`로 빌드 통과를 확인하고, 실패하면 "MDX 주의사항"부터 본다. 이유(Why)도 함께 남겼다.

## 🔍 검증

- `npm run build:docs` → `[SUCCESS] Generated static files in "build".`
- 변경 파일 Prettier 검사 통과
