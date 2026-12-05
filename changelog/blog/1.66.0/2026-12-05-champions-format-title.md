---
slug: champions-format-title
title: '챔피언스 상세 페이지에 싱글/더블 구분 추가'
description: '같은 포켓몬의 싱글·더블 상세 페이지가 title과 description이 완전히 같아 중복 페이지처럼 보이던 문제를, 문구·경로 표시·구조화 데이터에 배틀 형식을 넣어 구분했습니다.'
authors: [jsg3121, claude]
tags: [seo]
---

# 챔피언스 상세 페이지에 싱글/더블 구분 추가

> **작업 날짜**: 2026-12-05
> **브랜치**: `feature/1.66.0-champions-jsonld`

## 📋 작업 개요

**작업 유형**: SEO
**담당**: jsg3121, claude

## 🎯 작업 목표

같은 포켓몬의 `/champions/single/...`과 `/champions/double/...` 상세 페이지가 검색엔진에 서로 다른 페이지로 읽히게 한다.

<!-- truncate -->

## 📉 왜 필요했나

- 싱글·더블 상세 페이지는 사용률·기술·도구 데이터가 서로 다른데도 title, meta description, OG·Twitter 문구가 완전히 같았다. canonical은 각 URL 자기 자신을 가리킨다.
- 문구만 보면 같은 페이지가 두 개 있는 셈이라, Google이 둘 중 하나만 대표로 고르거나 클릭·링크 신호가 둘로 나뉠 수 있다. 같은 데이터를 제공하는 op.gg는 포켓몬당 URL이 하나다.
- 화면에서도 현재 형식은 상단 스위치의 강조 표시(`aria-current`)로만 구분되고, 텍스트로는 두 페이지 모두 "더블 배틀"과 "싱글 배틀"이 함께 들어 있다.

## ✨ 주요 변경사항

### 변경 1: `buildDetailTitle`·`buildDetailDescription`이 형식을 받는다

두 함수에 `formatSlug`를 추가하고 기존 형식 라벨 유틸(`getFormatShortLabel`, `getFormatLabel`)을 쓴다. 메타 태그와 JSON-LD가 같은 함수를 쓰므로 함께 바뀐다.

| 항목        | 변경 전                                                                 | 변경 후 (싱글)                                                                     |
| ----------- | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| title       | 히드런 챔피언스 도감 - 스탯·기술·특성                                   | 히드런 챔피언스 **싱글** 도감 - 스탯·기술·특성                                     |
| description | 불꽃·강철 타입 히드런 챔피언스 정보. 인기 기술 대지의힘, … 확인.        | 불꽃·강철 타입 히드런 챔피언스 **싱글 배틀** 정보. 인기 기술 대지의힘, … 확인.    |

OG·Twitter title과 이미지 alt는 `title`에서 파생되므로 따로 고치지 않았다. 폼 페이지(메가·리전·폼·거다이맥스)도 같은 함수를 거치므로 함께 적용된다.

### 변경 2: 배너 경로 표시와 JSON-LD BreadcrumbList에 형식 표기

포켓몬 배너 안의 경로 표시 첫 항목과 JSON-LD `BreadcrumbList` 2번째 항목을 같은 이름으로 바꿨다. 링크 대상(`/champions/{format}`)은 그대로다. GNB 메뉴의 "챔피언스"는 바꾸지 않았다.

| 위치                  | 변경 전   | 변경 후 (싱글)  |
| --------------------- | --------- | --------------- |
| 배너 경로 표시        | 챔피언스  | 챔피언스 싱글   |
| `BreadcrumbList` 2번째 | 챔피언스  | 챔피언스 싱글   |

`getChampionsDetailJsonLd`는 `formatLabel` 문자열을 인자로 받는다. `constants/`가 `utils/`를 불러오는 의존을 새로 만들지 않으려고, 라벨은 호출부(`renderChampionsDetail.tsx`)에서 `getFormatShortLabel`로 만들어 넘긴다.

## 🔍 검증

- `tsc --noEmit`, ESLint, Prettier 통과
- 로컬 개발 서버에서 `/champions/single/list/485`와 `/champions/double/list/485`의 `<title>`, meta description, JSON-LD `name`·`description`이 각각 싱글·더블로 나오는 것을 확인
- 같은 두 페이지에서 배너 경로 표시가 "챔피언스 싱글"·"챔피언스 더블"로, `BreadcrumbList` 2번째 항목이 같은 이름으로 나오는 것을 확인
- **확인하지 못한 것**: 로컬 API에 메타 데이터가 없어 description은 스탯 문구 분기만 확인했다. 메타 문구 분기는 같은 형식 라벨을 쓰므로 배포 후 운영 페이지에서 확인한다.

## 📌 참고 사항

- 진행 중인 title 실험(#293)은 일반 도감 `/detail` 페이지 대상이라 이번 변경과 겹치지 않는다.
- title의 "스탯·기술·특성" 문구는 같은 버전에서 성격·노력치 섹션이 생긴 뒤 화면 내용에 맞춰 다시 조정한다.
