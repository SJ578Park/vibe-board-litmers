# VibeBoard – Brand & UI Guidelines

> 이 문서는 Litmers Vibe Coding Contest용 VibeBoard 서비스의 **브랜드·UI 가이드라인**입니다.  
> 개발·디자인·카피 모두 이 문서를 기준으로 일관성을 유지합니다.

---

## 1. Brand Overview

### 1.1 Brand Name

- 서비스명: **VibeBoard**
- 표기:
  - 기본: `VibeBoard`
  - 로고/파비콘 축약형: `VB`
  - 코드/레포 이름: `vibeboard`, `vibeboard-web`

### 1.2 Brand Concept

- 한 줄 정의:  
  **“팀의 작업 분위기(Vibe)를 한눈에 보여주는 AI 이슈 트래킹 보드”**
- 핵심 키워드:
  - **가볍지만 깊이 있는** (Lightweight, but powerful)
  - **AI 보조** (Summary, Suggestion, Auto-label)
  - **실시간 흐름** (Board, Activity, Notification)
  - **팀 중심** (Team/Project 단위 협업)

### 1.3 Brand Personality

- 전체적인 인상:
  - 안정적이지만 지루하지 않은 **모던 SaaS**
  - 과장된 그래픽 대신 **깔끔한 정보 구조** + **은은한 동적 요소**
- 성격:
  - 차분함: 과도한 컬러/애니메이션 지양
  - 신뢰성: 상태·우선순위·권한 등이 명확하게 보이도록
  - 기민함: 인터랙션이 빠르고 반응성 좋게 설계

---

## 2. Voice & Tone (문장 스타일)

### 2.1 언어

- 기본 언어: **한국어 (KR)**
- 보조: 영어 사용은 UI 요소(예: Status, Label Name)에서 최소 수준으로 허용

### 2.2 Tone

- 친절하지만 과하지 않은 반말/존댓말 기준:
  - 제품 내에서: **존댓말** 사용
  - 안내/설명/툴팁: “~할 수 있습니다”, “~해주세요”
- 길지 않은 문장:
  - 1문장 20자를 넘지 않는 것을 목표
  - 중요한 정보는 리스트/태그로 분리

### 2.3 Copy 패턴 예시

- 버튼:
  - “이슈 생성”
  - “팀 초대 보내기”
  - “요약 생성”
- 상태 라벨:
  - “백로그”
  - “진행 중”
  - “완료”
- 오류:
  - “작업을 저장하지 못했습니다. 잠시 후 다시 시도해주세요.”
- AI 관련:
  - “이 이슈 요약하기”
  - “AI 추천 보기”
  - “중복 이슈 후보 확인”

---

## 3. Visual Identity

### 3.1 Color System

> Tailwind 기준으로 매핑해서 사용해도 됨. (예시: `primary = blue-600` 계열)

**Primary Palette (Vibe Blue)**  
- `--color-primary`: `#2563EB`  
- `--color-primary-soft`: `#DBEAFE`  
- `--color-primary-strong`: `#1D4ED8`  

**Accent & Status Colors**

- Accent (Highlight, AI 관련 요소)
  - `--color-accent`: `#F97316` (주황)
- Success (성공/완료)
  - `--color-success`: `#22C55E`
- Danger (삭제/경고)
  - `--color-danger`: `#EF4444`
- Warning (주의)
  - `--color-warning`: `#EAB308`
- Info (보조 정보)
  - `--color-info`: `#0EA5E9`

**Background & Surface**

- Light Mode
  - `--bg-body-light`: `#F9FAFB`
  - `--bg-surface-light`: `#FFFFFF`
  - `--border-subtle-light`: `#E5E7EB`
- Dark Mode (필수는 아니지만 고려)
  - `--bg-body-dark`: `#020617`
  - `--bg-surface-dark`: `#020617` ~ `#0B1120` 사이
  - `--border-subtle-dark`: `#1E293B`

**Text Colors**

- `--text-strong`: `#0F172A` (slate-900)
- `--text-default`: `#1F2933` ~ `#334155`
- `--text-muted`: `#6B7280`
- `--text-on-primary`: `#FFFFFF`

**Usage Rules**

- Primary는 **CTA 버튼·선택된 탭·활성 보드 컬럼 헤더** 등에 사용
- Accent는 **AI 관련 태그, 미니 배지, 그래프 포인트** 등에 제한적으로 사용
- Danger/Warning은 **텍스트·아웃라인·아이콘** 중심으로, 배경색 사용은 최소화

---

### 3.2 Typography

**Base Fonts**

- 한글: `Pretendard`, `Noto Sans KR`, `system-ui`
- 영문: `Inter`, `system-ui`

**Type Scale (Tailwind 기준)**

- 페이지 타이틀: `text-2xl` ~ `text-3xl`, `font-semibold`
- 섹션 타이틀: `text-xl`, `font-semibold`
- 카드/도표 타이틀: `text-lg`, `font-medium`
- 본문: `text-sm` ~ `text-base`, `font-normal`
- 라벨/메타정보: `text-xs` ~ `text-sm`, `font-medium`

**Line Height**

- Heading: `1.2` ~ `1.3`
- Body: `1.5` ~ `1.6`

---

### 3.3 Spacing & Layout

**Spacing Scale (px 기준)**

- 4, 8, 12, 16, 24, 32 를 기본 단위로 사용
- 공통 기준:
  - 카드 내부 패딩: `16px`
  - 섹션 상단 여백: `24px` ~ `32px`
  - 컴포넌트 간 기본 간격: `8px` 또는 `12px`

**Radius & Shadow**

- Radius:
  - 기본 카드/버튼: `12px`
  - Input: `8px` ~ `10px`
- Shadow:
  - `shadow-sm` 수준의 매우 약한 그림자만 사용
  - Hover 시 살짝 강조되도록 `shadow-md`까지 허용하되, 과도한 글로우 금지

**Layout 구조**

- 상단 AppBar:
  - 좌측: 서비스 로고/이름 VibeBoard
  - 중앙: 프로젝트/검색
  - 우측: 프로필, 알림 아이콘
- 좌측 Sidebar:
  - 상단: 팀/워크스페이스 선택
  - 하단: 프로젝트 리스트
- 메인 영역:
  - 상단: 프로젝트 헤더(이름, 설명, 필터, 정렬)
  - 중단: 칸반 보드 or 리스트 뷰
  - 하단: 로그/AI 추천/요약 패널(옵션)

---

## 4. Components & UI Patterns

### 4.1 Buttons

**Primary Button**

- 배경: `--color-primary`
- 텍스트: `--text-on-primary`
- Radius: `9999px` 또는 `12px` (한 프로젝트 내에서 일관되게)
- Hover: 배경을 `--color-primary-strong`
- 예:
  - “이슈 생성”
  - “팀 초대 보내기”
  - “AI 요약 생성”

**Secondary / Ghost Button**

- 투명 배경 + 테두리 (`border-subtle`)
- Hover 시 약한 배경 (`primary-soft` 또는 `slate-50`)

**Destructive Button**

- 배경: `--color-danger`
- Hover: `#DC2626`
- 가능하면 텍스트 옆에 아이콘(휴지통)을 붙여 의도를 명확하게 표시

---

### 4.2 Inputs & Forms

- Radius: `8px` ~ `10px`
- Border:
  - 기본: `1px solid #E5E7EB`
  - Focus: `1px solid #2563EB` + 희미한 `ring`
- Placeholder:
  - 색: `--text-muted`
  - 예: “이슈 제목을 입력하세요”

필드 간 간격은 **12px** 이상 확보.  
Form 그룹의 라벨은 `text-sm`, `font-medium` 사용.

---

### 4.3 Cards & Boards

**Issue Card**

- 배경: `#FFFFFF`
- Radius: `12px`
- 그림자: `shadow-sm`
- 내부 구조:
  - 상단: 이슈 제목 (한 줄, 나머지는 말줄임)
  - 중간: 라벨 / Assignee / Due Date
  - 하단: 코멘트 수, 첨부 파일 아이콘, AI 추천 여부 등

**Column (Status) 헤더**

- 제목 + 이슈 개수 배지
- 배경은 기본적으로 투명/아주 옅은 색,  
  Primary는 상태 강조용 라인이나 배지에만 사용

---

## 5. Iconography & Motion

### 5.1 Icon Style

- 선형(Line) 아이콘 위주 (예: Lucide, Heroicons)
- Stroke 두께는 일정하게 유지 (2px 내외)

아이콘 사용 예시:

- 알림: 종 모양
- 팀: 사람 여러 명 실루엣
- 프로젝트: 폴더/보드 아이콘
- AI 기능: 작은 별/번개/스파크 모양

### 5.2 Motion & Interaction

- 애니메이션은 **빠르고 짧게 (150–200ms)**  
- 사용 위치:
  - 칸반 카드 드래그 시 자연스러운 위치 전환
  - 버튼 hover 시 살짝 scale-up (`scale(1.02)` 이하)
  - AI 응답 로딩 시 미니 로딩 인디케이터(점 3개)

과한 파티클, 긴 easing, 눈에 거슬리는 변화는 지양.

---

## 6. Branding for Meta (간단 OG/Favicon 가이드)

> 실제 구현 시 시간이 허용하면 다음을 따라 적용.

### 6.1 Favicon

- `VB` 알파벳을 활용한 단색 아이콘
  - 배경: `--color-primary`
  - 글자: `#FFFFFF`
- 정사각형 기반 1:1 비율

### 6.2 Open Graph

- `og:title`: `VibeBoard – AI 기반 이슈 트래킹 보드`
- `og:description`:  
  `VibeBoard는 AI 요약·제안·자동 라벨링을 제공하는 팀/프로젝트 이슈 트래킹 웹서비스입니다. 칸반 보드, 대시보드, 알림까지 한 곳에서 관리하세요.`
- `og:type`: `website`
- `og:image`: 단색 배경 위에 VibeBoard 로고와 간단한 보드 UI가 들어간 이미지 (준비 가능 시)

---

## 7. Accessibility & General Rules

- 텍스트 대비:
  - 주요 텍스트와 배경의 대비비는 WCAG AA 수준(4.5:1) 이상 유지 권장
- Focus state:
  - 키보드 포커스가 명확하게 보이도록 outline 유지
- 색상 의존 최소화:
  - 상태/우선순위를 색만으로 구분하지 않고, 라벨/아이콘/텍스트로 같이 표현

---

## 8. Implementation Notes (개발자 메모)

- Tailwind 사용 시 공통 토큰(색/간격/반지름)을 `tailwind.config.js`에 정의
- 다크모드는 여유가 있을 경우 `class="dark"` 기반 토글로 구현
- 컴포넌트 우선순위:
  1. App Shell (헤더/사이드바/메인 레이아웃)
  2. 버튼, 입력, 카드, 모달
  3. 칸반 컬럼 & 드래그 인터랙션
  4. 활동 로그, 알림, AI 패널

---

이 문서는 **브랜드 및 UI의 기준점**으로 사용하고,  
구현 중 세부 조정이 필요하면 이 가이드를 약간 수정·보완하되  
**색/타입/레이아웃의 큰 기준은 유지**하는 방향으로 진행합니다.
