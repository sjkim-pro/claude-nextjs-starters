---
name: review-dashboard-2026-05-30
description: 대시보드 관련 5개 신규 파일 코드 리뷰 — 반복 패턴, 타입 안전성, 레이아웃 충돌, 접근성 이슈 정리
metadata:
  type: project
---

# 대시보드 코드 리뷰 (2026-05-30)

## 리뷰 대상
- app/(dashboard)/layout.tsx
- app/(dashboard)/dashboard/page.tsx
- app/(dashboard)/dashboard/analytics/page.tsx
- app/(dashboard)/dashboard/users/page.tsx
- app/(dashboard)/dashboard/settings/page.tsx

## 주요 발견 패턴

### 반복적으로 발견된 문제
1. **`key={index}` 사용** — dashboard/page.tsx의 ACTIVITIES 목록에서 발견. user 이름 또는 복합 식별자 사용 권장
2. **통계 카드 패턴 3중 중복** — dashboard, analytics, users 페이지에서 동일한 stat 카드 렌더링 코드 반복. `StatCard` 공통 컴포넌트 추출 필요
3. **trend와 change 값이 맞지 않는 로직 버그** — analytics/page.tsx에서 이탈률의 trend가 "up"인데 change가 "-1.2%"로 감소. 이탈률은 낮을수록 좋으므로 trend 판단 로직이 지표 성격을 반영해야 함
4. **색상 하드코딩** — `text-green-600 dark:text-green-400`, `text-red-600 dark:text-red-400` 패턴이 여러 파일에 반복. CSS 변수 토큰 부재
5. **클래스네임 인라인 조건부 처리** — `cn()` 미사용, 템플릿 리터럴로 조건 처리

### 아키텍처 이슈
- dashboard layout.tsx가 `<main>` 태그를 중첩 생성 (루트 layout에도 `<main>` 존재)
- `h-[calc(100vh-56px)]`에서 56px이 매직 넘버 — Header 높이와 연동 관리 필요

### 타입 안전성
- STATS, ACTIVITIES 등 상수 배열에 타입 미선언 (타입 추론에만 의존)
- `trend: "up" | "down"` 리터럴 타입 미정의

### 접근성
- Avatar에 alt/aria-label 미제공
- 진행률 바에 aria-valuenow/aria-valuemax 미적용
- 아이콘 전용 렌더링 시 aria-hidden 미처리

## 코드 스타일 관찰
- `cn()` 유틸리티 미활용 (인라인 템플릿 리터럴 선호 패턴 발견 — 집중 모니터링 필요)
- 상수 배열 타입 미선언 패턴 반복
- metadata title 포맷이 일관되지 않음 (dashboard는 "대시보드", 나머지는 "페이지명 | Next Starter")
  — 루트 layout에 template 설정이 있으므로 모든 페이지가 단순 제목만 넣으면 됨

## 향후 리뷰 집중 항목
- `cn()` 사용 여부 확인 필수
- 공통 컴포넌트(StatCard 등) 추출 권장 패턴 반복 제안
- 지표별 trend 방향 논리 버그 주의
