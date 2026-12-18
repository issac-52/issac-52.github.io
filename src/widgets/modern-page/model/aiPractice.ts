import type { Language } from '@/shared/model/useLanguageStore';

type L3 = Record<Language, string>;

export interface AiPractice {
  id: string;
  title: L3;
  context: L3;
  delegated: L3;
  decided: L3;
  verified: L3;
}

/** How I split work with AI tools: what I handed off, what I decided, and how I checked the result. */
export const aiPractices: AiPractice[] = [
  {
    id: 'closed-network-mcp',
    title: { ko: '폐쇄망 AI 개발 환경', en: 'AI tooling on an air-gapped network', ja: '閉域網でのAI開発環境' },
    context: { ko: 'MG신용정보 · 실무', en: 'MG Credit Information · at work', ja: 'MG信用情報・実務' },
    delegated: {
      ko: '코드 수정과 테스트 실행을 사내 AI 도구(Qwen Code)에 맡김',
      en: 'Code changes and test runs, handed to the in-house AI tool (Qwen Code)',
      ja: 'コード修正とテスト実行を社内AIツール（Qwen Code）に任せる',
    },
    decided: {
      ko: 'QWEN.md로 프로젝트 규칙을 주입하고, 커스텀 커맨드 4개와 Gradle 테스트를 실행하는 로컬 MCP 서버를 직접 개발',
      en: 'Wrote QWEN.md project rules, four custom commands, and a local MCP server that runs Gradle tests',
      ja: 'QWEN.mdでプロジェクト規約を与え、カスタムコマンド4つとGradleテストを実行するローカルMCPサーバーを自作',
    },
    verified: {
      ko: 'AI가 고친 뒤 테스트를 직접 돌려 통과 여부를 확인하게 해, 결과를 눈으로만 보지 않음',
      en: 'The AI runs the tests itself after each change, so results are checked by tests, not by eye',
      ja: '修正後にAI自身がテストを実行して合否を確認し、目視だけに頼らない',
    },
  },
  {
    id: 'field-work',
    title: { ko: '수도관리자', en: 'Water Operations Manager', ja: '水道現場業務管理システム' },
    context: { ko: '실서비스 · 실사용자 약 30명 · Codex', en: 'In production · about 30 users · Codex', ja: '本番運用・利用者約30名・Codex' },
    delegated: {
      ko: '화면과 API 구현을 Codex와 함께 진행',
      en: 'Screens and APIs, built together with Codex',
      ja: '画面とAPIの実装をCodexと進める',
    },
    decided: {
      ko: '업무 규칙, 데이터 보호 범위, 배포 방식은 직접 결정',
      en: 'Business rules, data-protection scope and deployment decided by me',
      ja: '業務ルール、データ保護の範囲、デプロイ方式は自分で決定',
    },
    verified: {
      ko: '운영 중 발견한 문제는 실패하는 테스트로 먼저 재현한 뒤 수정. 목록 조회 SQL을 페이지당 62회에서 4회로 줄임',
      en: 'Bugs found in production are reproduced with a failing test before the fix; cut SQL calls per list page from 62 to 4',
      ja: '運用中の不具合は失敗するテストで再現してから修正。一覧1ページのSQLを62回から4回に削減',
    },
  },
  {
    id: 'meter-admin',
    title: { ko: '야장관리자', en: 'Field Survey Manager', ja: '現地調査管理システム' },
    context: { ko: '2026.05 – 현재 · 협력 업체 공식 도구 · Claude Code', en: 'May 2026 – present · partner’s official tool · Claude Code', ja: '2026年5月〜現在・協力会社の公式ツール・Claude Code' },
    delegated: {
      ko: '하루 이틀 안에 현장에서 쓸 수 있는 첫 버전 구현을 Claude Code에 맡김',
      en: 'A first version usable in the field within a day or two, built with Claude Code',
      ja: '1〜2日で現場で使える最初の版をClaude Codeで実装',
    },
    decided: {
      ko: 'CLAUDE.md·ARCHITECTURE.md로 구조 규칙을 정하고, 업체 채택 후 비용을 비교해 이미지 저장소를 Cloudflare R2로 결정',
      en: 'Set structure rules in CLAUDE.md and ARCHITECTURE.md; after adoption, compared costs and chose Cloudflare R2 for images',
      ja: 'CLAUDE.md・ARCHITECTURE.mdで構造ルールを定め、採用後にコストを比較して画像保存先をCloudflare R2に決定',
    },
    verified: {
      ko: '운영 담당자와 계속 소통하며 요청과 오류를 받아 유지보수. 재업로드해도 현장 입력값이 지켜지는지 확인',
      en: 'Maintained through ongoing contact with the operations lead; checked that field values survive re-imports',
      ja: '運用担当者と継続的にやり取りしながら保守。再アップロードしても現場入力値が保たれるかを確認',
    },
  },
  {
    id: 'weekly-blog',
    title: { ko: 'Browinfo · 주간 매거진', en: 'Browinfo · Weekly Magazine', ja: 'Browinfo · 週刊マガジン' },
    context: { ko: 'browinfo.com 공개 운영', en: 'Live at browinfo.com', ja: 'browinfo.comで公開運用' },
    delegated: {
      ko: '기사 초안 작성을 AI에 맡김',
      en: 'Article drafts written by AI',
      ja: '記事の下書きをAIに任せる',
    },
    decided: {
      ko: 'OAuth로 보호한 MCP/API로 초안을 받는 구조와 출처 검사 기준을 설계',
      en: 'Designed the OAuth-protected MCP/API intake and the source-check rules',
      ja: 'OAuthで保護したMCP/APIで下書きを受け取る構成と出典チェックの基準を設計',
    },
    verified: {
      ko: '출처 자동 검사를 통과한 글만 발행하고, 재전송 중복은 막음',
      en: 'Only articles that pass the automatic source check are published; retries are de-duplicated',
      ja: '出典の自動チェックを通過した記事だけを公開し、再送の重複を防止',
    },
  },
  {
    id: 'smith-and-hold',
    title: { ko: 'SMITH & HOLD · 강화 디펜스 게임', en: 'SMITH & HOLD · Forge Defense game', ja: 'SMITH & HOLD · 強化ディフェンスゲーム' },
    context: { ko: '2026.12 · 취미로 만든 플레이 가능한 데모 · Claude', en: 'Dec 2026 · playable hobby demo · Claude', ja: '2026年12月・趣味で作ったプレイ可能なデモ・Claude' },
    delegated: {
      ko: '엔진과 화면 구현, 밸런스 시뮬레이터, PixelLab으로 도트 그림을 뽑아 잘라 넣는 작업, 배포까지 Claude에 맡김',
      en: 'Engine and UI code, the balance simulators, generating and slicing pixel art with PixelLab, and deployment, all handed to Claude',
      ja: 'エンジンと画面の実装、バランスシミュレーター、PixelLabでのドット絵生成と切り出し、デプロイまでClaudeに任せる',
    },
    decided: {
      ko: '게임 규칙과 "위험을 안고 올릴수록 강해져야 한다"는 밸런스 원칙, 무기 진화 계열을 직접 정함. 직접 플레이해 보고 템포가 빠르다고 판단해 일시 정지 추가, 파괴 확률 축소, 소환권 축소로 방향을 바꿈',
      en: 'Set the game rules, the balance principle that taking more risk must make you stronger, and the weapon evolution lines. After playing it myself and finding the tempo too fast, redirected to add pause, lower break odds and fewer summons',
      ja: 'ゲームのルール、「リスクを取って上げるほど強くなるべき」というバランスの原則、武器の進化系統を自分で決定。自分でプレイしてテンポが速すぎると判断し、一時停止の追加、破壊確率の引き下げ、召喚数の削減へ方向を変更',
    },
    verified: {
      ko: '규칙은 테스트 29개로 고정하고, 밸런스를 바꿀 때마다 전략별·구성별로 1,000판씩 시뮬레이션해 클리어율을 기획서에 기록. 감으로 맞추지 않고 원칙이 수치로 지켜지는지 확인',
      en: 'Rules are pinned by 29 tests; every balance change is re-simulated for 1,000 games per strategy and per unit composition, with clear rates recorded in the design doc, so the principle is checked by numbers, not by feel',
      ja: 'ルールはテスト29件で固定し、バランスを変えるたびに戦略別・編成別に1,000回ずつシミュレーションしてクリア率を企画書に記録。感覚ではなく数値で原則が守られているかを確認',
    },
  },
];

export const heroStats: { value: L3; label: L3 }[] = [
  {
    value: { ko: '하루 100건 해소', en: '100/day resolved', ja: '1日100件を解消' },
    label: { ko: '쌓이던 데이터 정합성 오류 (상품 약 10억 건 환경)', en: 'Recurring data consistency errors (≈1B products)', ja: '発生し続けていたデータ整合性エラー（商品約10億件）' },
  },
  {
    value: { ko: '55초 → 0.041초', en: '55s → 0.041s', ja: '55秒 → 0.041秒' },
    label: { ko: '실행 계획 분석으로 조회 성능 개선', en: 'Query time, after execution-plan analysis', ja: '実行計画の分析で照会を高速化' },
  },
  {
    value: { ko: '실사용자 약 30명', en: '≈30 daily users', ja: '利用者 約30名' },
    label: { ko: 'AI와 함께 만들어 직접 운영하는 현장 업무 시스템', en: 'A field system I built with AI and run myself', ja: 'AIと開発し自ら運用する現場業務システム' },
  },
];
