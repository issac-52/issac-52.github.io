# Yisak Oh Portfolio

개인 포트폴리오 사이트입니다. https://issac-52.github.io

경력과 개발 기록, 사이드 프로젝트 세 개(야장관리자, 수도관리자, Browinfo)의 상세 페이지, 그리고 취미로 만든 게임 두 개(SMITH & HOLD, 땡잡이)의 데모 링크를 한국어, 영어, 일본어로 제공합니다. React, TypeScript, Vite로 만들었습니다.

## 실행

```sh
npm ci
npm run dev
npm run build
```

## 언어

상단 버튼으로 언어를 바꿉니다. 선택은 브라우저에 저장되고, `?lang=ko`, `?lang=en`, `?lang=ja` 주소로 바로 열 수 있습니다.

## 페이지

GitHub Pages에서 새로고침해도 열리도록 해시 경로를 씁니다.

| 경로 | 내용 |
| --- | --- |
| `/` | 프로젝트, 경력과 개발 기록, AI로 일하는 방식, 취미, 기술 |
| `#/projects/meter-admin` | 야장관리자 |
| `#/projects/field-work` | 수도관리자 |
| `#/projects/field-work/performance` | 수도관리자 목록 조회 성능 개선 기록 |
| `#/projects/weekly-blog` | Browinfo |

## 콘텐츠 위치

| 내용 | 파일 |
| --- | --- |
| 경력 | `src/entities/experience/model/data.ts` |
| 개발 기록 | `src/entities/work/model/data.ts` |
| 프로젝트 카드 | `src/entities/project/model/data.ts` |
| 취미 (게임) | `src/entities/hobby/model/data.ts` |
| 경력·프로젝트의 영어, 일본어 문구 | `src/shared/config/localizedContent.ts` |
| 기술 스택 | `src/entities/person/model/personalInfo.ts` |
| 홈 화면 문구, 학력 | `src/widgets/modern-page/ui/ModernPage.tsx` |
| 프로젝트 썸네일 | `public/thumb-<프로젝트 id>.webp` (640×400) |
| 프로젝트 카드의 AI 분담(맡긴 일·정한 일·검증) | `src/widgets/modern-page/model/aiPractice.ts` — 프로젝트와 id가 같으면 카드 안에, 아니면 "AI로 일하는 방식"에 나옵니다 |
| 프로젝트 상세 | `src/pages/*/ui/*Page.tsx` |
| 이메일, GitHub, LinkedIn | `src/shared/config/site.ts` |

수도관리자 성능 수치는 `src/pages/fieldwork/model/performance.json`에, 그래프와 측정 리포트는 `public/fieldwork`에 있습니다. 원본은 [field-worker](https://github.com/issac-52/field-worker) 저장소이고, 모두 가상 데이터로 측정했습니다.

## 배포

`main`에 병합하면 GitHub Actions가 빌드해 GitHub Pages에 배포합니다. PR에서는 빌드만 확인합니다.
