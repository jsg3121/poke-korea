---
slug: error-response-cache-header
title: '오류 응답에 붙던 1일 CDN 캐시 제거'
description: 'API 장애로 페이지가 500을 응답할 때도 Cache-Control에 s-maxage=86400이 붙어 CDN이 장애 화면을 최대 하루 보관할 수 있던 문제를 고쳤습니다. 정상 응답의 캐시 값은 그대로입니다.'
authors: [jsg3121, claude]
tags: [bug-fix, nextjs]
---

# 오류 응답에 붙던 1일 CDN 캐시 제거

> **작업 날짜**: 2027-01-02
> **브랜치**: `feature/1.70.1-error-cache-header`

## 📋 작업 개요

**작업 유형**: 버그 수정
**담당**: jsg3121, claude

## 🎯 작업 목표

5xx 응답이 CDN에 오래 보관되지 않게 한다. 정상 응답의 `Cache-Control`과 HTML은 바꾸지 않는다.

<!-- truncate -->

## 📉 왜 필요했나

- `next.config.js`의 `headers()`는 렌더링 전에 경로만 보고 적용된다. Next.js는 이미 있는 `Cache-Control`을 덮어쓰지 않으므로, 렌더링이 실패해 500이 되어도 `s-maxage=86400`이 남는다.
- CloudFront는 오류 응답도 `s-maxage`와 오류 캐싱 최소 TTL 중 긴 쪽만큼 캐시한다. API가 복구된 뒤에도 장애 화면이 최대 하루 남을 수 있었다.

## ✨ 주요 변경사항

- `src/instrumentation.ts`를 추가해 서버 시작 때 `modules/errorCacheControl.module.ts`를 등록한다.
- 이 모듈은 헤더를 보내기 직전에 상태 코드를 확인해, 5xx면 `Cache-Control`을 `private, no-cache, no-store, max-age=0, must-revalidate`로 바꾼다. Next.js가 자체 오류 페이지에 쓰는 값과 같다.

## 🔍 검증

로컬 프로덕션 빌드에서 API를 연결한 상태와 끊은 상태로 경로 48개와 HEAD·RSC 요청을 수정 전후로 비교했다.

| 상황 | 변경 전 | 변경 후 |
| --- | --- | --- |
| API 장애, 캐시 규칙이 있는 페이지의 500 | `s-maxage=86400` | `no-store` |
| 200·308·404 | 경로별 값 | 변경 전과 같음 |
| API 복구 후 200 | 경로별 값 | 변경 전과 같음 |

실제 CloudFront를 거친 응답은 확인하지 않았다.

## 📌 참고 사항

- 페이지 이동에 쓰는 RSC 응답은 렌더링이 실패해도 상태 코드가 200이라 이번 수정이 적용되지 않는다.
- 404의 캐시 값은 바꾸지 않았다.
