import type { Language } from '@/shared/model/useLanguageStore';

type L3 = Record<Language, string>;

export interface Hobby {
  id: string;
  name: L3;
  status: L3;
  desc: L3;
  tags: string[];
  href: string;
  thumb: string;
}

/** Games I make for fun. Kept apart from the work projects: they show how I work with AI, not web engineering. */
export const hobbies: Hobby[] = [
  {
    id: 'smith-and-hold',
    name: { ko: 'SMITH & HOLD · 강화 디펜스', en: 'SMITH & HOLD · Forge Defense', ja: 'SMITH & HOLD · 強化ディフェンス' },
    status: { ko: '2026.12 · 플레이 가능한 데모', en: 'Dec 2026 · Playable demo', ja: '2026年12月・プレイ可能なデモ' },
    desc: {
      ko: '몬스터는 계속 쌓이고, 유닛을 강하게 만드는 방법은 깨질 수 있는 망치질뿐인 모바일 웹 게임. 규칙과 밸런스 원칙은 직접 정하고 구현은 Claude에 맡겼습니다. 규칙은 테스트 29개로 고정하고, 밸런스는 바꿀 때마다 전략별로 1,000판씩 시뮬레이션해 확인했습니다.',
      en: 'A mobile web game where monsters keep piling up and the only way to strengthen a unit is a hammer strike that can break it. I set the rules and balance principles and handed the implementation to Claude. Rules are pinned by 29 tests, and each balance change is checked with 1,000 simulated games per strategy.',
      ja: 'モンスターが溜まり続け、ユニットを強くする手段は壊れるかもしれない鍛冶の一打だけ、というモバイルWebゲーム。ルールとバランスの原則は自分で決め、実装はClaudeに任せました。ルールはテスト29件で固定し、バランスは変更のたびに戦略ごと1,000回のシミュレーションで確認しています。',
    },
    tags: ['Claude', 'TypeScript', 'React', 'Canvas', 'Vitest'],
    href: 'https://smith-and-hold.vercel.app',
    thumb: '/smith-and-hold.webp',
  },
  {
    id: 'ddaeng',
    name: { ko: '땡잡이 : 요괴 노름판', en: 'DDAENG KILLER', ja: 'DDAENG KILLER（テンジャビ）' },
    status: { ko: '2026.12 · 플레이 가능한 데모', en: 'Dec 2026 · Playable demo', ja: '2026年12月・プレイ可能なデモ' },
    desc: {
      ko: '화투 두 장으로 족보를 만들어 요괴의 판돈을 넘기는 섯다 기반 덱빌딩 로그라이트. 같은 방식으로 만들었습니다. 규칙은 화면과 분리한 엔진에 두고 테스트 77개로 고정했으며, 난이도는 대결과 런 시뮬레이터로 조정합니다.',
      en: 'A deck-building roguelite based on Seotda, a Korean two-card game played with hwatu cards: make a hand from two cards to beat each yokai’s stake. Built the same way. Rules live in an engine separate from the UI and are pinned by 77 tests; difficulty is tuned with duel and run simulators.',
      ja: '花札2枚で役を作り、妖怪の賭け金を超えていく、韓国の花札ゲーム「ソッタ」を基にしたデッキ構築ローグライト。同じ進め方で作りました。ルールは画面から切り離したエンジンに置いてテスト77件で固定し、難易度は対戦とランのシミュレーターで調整しています。',
    },
    tags: ['Claude', 'TypeScript', 'React', 'Vitest'],
    href: 'https://seotda-psi.vercel.app',
    thumb: '/ddaeng.webp',
  },
];
