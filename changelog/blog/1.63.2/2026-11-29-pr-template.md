---
slug: pr-template
title: 'PR 템플릿을 .github 파일 하나로 통합'
description: 'create-pr 스킬 템플릿과 GitHub PR 템플릿이 따로 관리되어 관련 이슈·검토한 대안 섹션이 어긋나 있던 문제를, .github 템플릿을 유일한 원본으로 두는 방식으로 정리했다.'
authors: [jsg3121, claude]
tags: [docs]
---

# PR 템플릿을 .github 파일 하나로 통합

> **작업 날짜**: 2026-11-29
> **브랜치**: `feature/1.63.2-pr-template`

## 📋 작업 개요

**작업 유형**: 문서 (하네스)
**담당**: Claude Code

## 🎯 작업 목표

- PR 템플릿을 한 파일로 합쳐, Claude가 만드는 PR과 GitHub 웹에서 여는 PR이 같은 양식을 쓰게 한다.

<!-- truncate -->

## 📉 왜 필요했나

PR 템플릿이 두 벌 있었다.

| 파일                                                | 쓰는 곳                      |
| --------------------------------------------------- | ---------------------------- |
| `.claude/skills/create-pr/templates/pr-template.md` | `create-pr` 스킬로 만드는 PR |
| `.github/PULL_REQUEST_TEMPLATE.md`                  | GitHub 웹에서 여는 PR        |

스킬 템플릿에만 "🔀 검토한 대안"(1.62.8)과 "🔗 관련 이슈"(1.63.1) 섹션이 추가되고 `.github` 쪽은 갱신되지 않았다. 검토한 대안은 구조 결정의 유일한 근거 기록이고(`decisions/index.md`), 관련 이슈는 릴리즈 PR에서 이슈를 닫는 통로라 두 섹션 모두 빠지면 안 된다.

## ✨ 주요 변경사항

| 파일                                                | 변경                                                                             |
| --------------------------------------------------- | -------------------------------------------------------------------------------- |
| `.github/PULL_REQUEST_TEMPLATE.md`                  | 스킬 템플릿 내용으로 교체 — "관련 이슈"·"검토한 대안" 섹션 추가                  |
| `.claude/skills/create-pr/templates/pr-template.md` | 삭제 (빈 `templates/` 폴더도 제거)                                               |
| `.claude/skills/create-pr/SKILL.md`                 | 4.2 본문 작성과 참고 목록이 `.github/PULL_REQUEST_TEMPLATE.md`를 가리키도록 변경 |

## ⚠️ 구현 시 고려한 점

| 안                           | 판단 | 이유                                                                       |
| ---------------------------- | ---- | -------------------------------------------------------------------------- |
| `.github` 템플릿 하나로 통합 | 채택 | 원본이 한 곳이라 다시 어긋나지 않고, GitHub 웹 PR에도 같은 양식이 채워진다 |
| 스킬 템플릿 내용을 복사      | 기각 | 두 벌을 계속 함께 고쳐야 해 이번과 같은 어긋남이 반복된다                  |

GitHub는 저장소의 `.github/PULL_REQUEST_TEMPLATE.md`를 PR 본문 기본값으로 채운다([GitHub Docs](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/creating-a-pull-request-template-for-your-repository)).

## 🔍 검증

- 예전 경로(`pr-template.md`)를 참조하는 문서가 `.claude/`·`CLAUDE.md`·changelog에 남아 있지 않은지 검색으로 확인했다.
- GitHub 웹에서 새 템플릿이 채워지는지는 이 변경이 main에 머지된 뒤 확인할 수 있다. 템플릿은 기본 브랜치의 파일을 쓰기 때문이다.
