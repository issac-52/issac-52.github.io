import { experiences } from '@/entities/experience/model/data';
import { projects } from '@/entities/project/model/data';
import type { Experience } from '@/entities/experience/model/types';
import type { Language } from '@/shared/model/useLanguageStore';

const englishExperience: Record<string, Pick<Experience, 'name' | 'period' | 'role' | 'desc'>> = {
  'exp-0': {
    name: 'MG Credit Information · NCS Modernization TF',
    period: 'Jul 2026 – Present',
    role: 'Java API & Vue Application Development',
    desc: 'Joined a team migrating three PowerBuilder counselor systems to a Java/Vue web application; one is complete and a second is in progress. Analyze existing source code and workflows, and translate requirements from the project manager and business users into APIs and screens.\n\nUsed MySQL 5.7 execution plans to identify full table scans and adjusted indexes and predicates. A single SELECT went from 55 seconds to 0.041 seconds on retest.\n\nIn an environment using both MySQL and Sybase, I wrote tests that verify transaction rollback and propagation and Sybase transaction modes, and set up an air-gapped development environment where an AI coding assistant can run the tests itself.',
  },
  'exp-1': {
    name: 'Connectwave · Danawa Division, Back-office Development Team',
    period: 'Aug 2022 – Mar 2026',
    role: 'Back-office Development · Unified Admin Platform TF',
    desc: 'Maintained core catalog and product management logic in Java/Spring and PHP for the Danawa back office, which handles about 1 billion products and 30,000–100,000 product links a day. On my own, I traced and eliminated roughly 100 consistency errors a day between Elasticsearch and Altibase (100% contribution), and automated merchant spreadsheet reconciliation that developers had run by hand five or six times a week (about 60% contribution).\n\nFrom Jan 2025 to Jan 2026, in a four-person team, I led the frontend of the unified Enuri–Danawa admin platform from its foundations to launch (70–80% contribution): Feature-Sliced Design structure, core domain screens, shared components, Storybook for working with planners and operators, and GitLab CI/CD into Kubernetes. A blue-green setup also removed the 5–10 second outage on every deploy.',
  },
};
const japaneseExperience: Record<string, Pick<Experience, 'name' | 'period' | 'role' | 'desc'>> = {
  'exp-0': {
    name: 'MG信用情報 · NCS業務システム移行プロジェクト',
    period: '2026年7月 – 現在',
    role: 'Java API・Vue業務画面の開発',
    desc: 'PowerBuilderベースの相談員向け業務システム3つをJava / VueのWebアプリケーションへ移行するプロジェクトに参画し、1つの移行を終え、もう1つを移行中です。既存のソースコードと画面の処理順序を分析し、PMや業務部門の要件を担当機能のAPIと画面に反映しています。\n\nMySQL 5.7の実行計画で大規模テーブルのフルスキャンを確認し、インデックスと検索条件を調整しました。単一のSELECTを再計測したところ、実行時間は55秒から0.041秒に短縮されました。\n\nMySQLとSybaseを併用する環境で、トランザクションのロールバック・伝播とSybaseのトランザクションモードを検証するテストを作成しました。また、閉域網の中でAIコーディングツールがテストまで自ら実行できる開発環境を構築しました。',
  },
  'exp-1': {
    name: 'Connectwave · Danawa事業部 バックオフィス開発チーム',
    period: '2022年8月 – 2026年3月',
    role: 'バックオフィス開発・統合管理プラットフォーム開発',
    desc: '韓国の価格比較サービス「Danawa」のバックオフィスで、全商品約10億件、1日3万〜10万件の商品リンクを処理する環境のもと、カタログや商品を管理する中核ロジックの保守をJava/SpringとPHPで担当しました。ElasticsearchとAltibaseの間で1日100件前後発生していた整合性エラーを、原因の追跡から一人で行って解消し（貢献度100%）、開発者が週5〜6回手作業で行っていた出店事業者Excelの照合を、管理者が自分で処理できるよう自動化しました（貢献度約60%）。\n\n2025年1月〜2026年1月は4名のチームで、Enuri・Danawa統合管理プラットフォームのフロントエンドを土台の設計からリリースまで主導しました（貢献度70〜80%）。FSDによる構成、中核ドメインの画面、共通コンポーネント、Storybookを使った企画・運用担当者とのやり取り、GitLab CI/CDによるKubernetesへのデプロイ連携を担当し、Blue-Greenデプロイでデプロイのたびに起きていた5〜10秒の画面停止もなくしました。',
  },
};
export const getExperiences = (language: Language) => language === 'ja'
  ? experiences.map(item => ({ ...item, ...japaneseExperience[item.id] })) : language === 'en'
  ? experiences.map(item => ({ ...item, ...englishExperience[item.id] })) : experiences;

const englishProjects = {
  'meter-admin': {
    name: 'Field Survey Manager',
    period: 'May 2026 – present · In production, maintained',
    role: 'Side project · Client work',
    desc: 'Built to replace the paper field notes I carried while doing water surveys myself. It connects Excel imports, field entry, photos, maps and exports for meter and valve surveys, keeps field values on re-import, and fills results into the original Excel template. The partner company I work with now uses it as its official tool, and since May 2026 I have maintained it in ongoing contact with their operations lead, handling requests and fixing issues.',
  },
  'weekly-blog': {
    name: 'Browinfo · Weekly Magazine',
    period: 'Live at browinfo.com',
    role: 'Side project',
    desc: 'A weekly magazine that checks the sources of articles written in ChatGPT automatically and publishes the ones that pass. Live at browinfo.com; I replaced approve-every-article with auto-publishing based on how it ran in practice, and built retry de-duplication and source management.',
  },
  'field-work': {
    name: 'Water Operations Manager',
    period: 'Live in production · about 30 active users',
    role: 'Side project · Client work',
    desc: 'A field operations system connecting Excel imports, maps and geocoding, START/END readings, photos, settlement and HWPX exports for about 20,000 sites. It runs in production with about 30 people using it daily. Built with Codex; cut SQL calls for one list page from 62 to 4.',
  },
  'smith-and-hold': {
    name: 'SMITH & HOLD · Forge Defense',
    period: 'Dec 2026 · Playable demo',
    role: 'Side project · Game',
    desc: 'A mobile web game where monsters keep piling up and the only way to strengthen a unit is a hammer strike that can break it. It is a hobby game, not a web service, and I handed most of the code and pixel art to Claude. I set the rules and the balance principles, and changed direction based on my own playtests. The rules live in a pure TypeScript engine separate from the UI and are pinned by 29 tests; balance was tuned by running 1,000 simulated games per strategy on the same engine and recording the results in the design doc.',
  },
};
const japaneseProjects = {
  'meter-admin': {
    name: '現地調査管理システム', period: '2026年5月〜現在・本番運用・保守', role: '個人開発・受託',
    desc: '自ら水道調査をしていた頃に持ち歩いていた紙の野帳を置き換えるために作った管理ツールです。需要家・バルブ調査のExcel登録から現場入力・写真・地図・結果出力までをつなぎ、再アップロードしても現場の調査値を守り、元のExcel様式に結果を書き込みます。現在は協力会社が公式ツールとして使っており、2026年5月から運用担当者と継続的にやり取りしながら、要望の反映や不具合修正などの保守を担当しています。',
  },
  'field-work': {
    name: '水道現場業務管理システム', period: '本番運用中・利用者約30名', role: '個人開発・受託',
    desc: '約2万件の需要家を対象に、Excel登録、地図・位置情報、検針、写真、精算、HWPX出力をつなぐ現場業務システムです。本番運用中で、約30名が日々の業務で利用しています。Codexを使って開発し、一覧1ページあたりのSQL実行回数を62回から4回に減らしました。',
  },
  'weekly-blog': {
    name: 'Browinfo · 週刊マガジン', period: '公開運用中・browinfo.com', role: '個人開発',
    desc: 'ChatGPTで書いた週刊記事の出典を自動で検査し、通過した記事をすぐに公開するマガジンです。browinfo.comで公開運用中で、すべての記事を承認していた流れを運用経験に合わせて自動公開に変え、再送時の重複防止と出典管理を実装しました。',
  },
  'smith-and-hold': {
    name: 'SMITH & HOLD · 強化ディフェンス', period: '2026年12月・プレイ可能なデモ', role: '個人開発・ゲーム',
    desc: 'モンスターが溜まり続け、ユニットを強くする手段は壊れるかもしれない鍛冶の一打だけ、というモバイルWebゲームです。Webサービスではなく趣味で作ったゲームで、コードとドット絵の大半をClaudeに任せました。私はルールとバランスの原則を決め、自分でプレイした結果をもとに方向を修正しました。ルールは画面から切り離した純粋なTypeScriptエンジンに置いてテスト29件で固定し、バランスは同じエンジンで戦略ごとに1,000回のシミュレーションを回し、結果を企画書に残しながら調整しました。',
  },
};
export const getProjects = (language: Language) => language === 'ja'
  ? projects.map(item => ({ ...item, ...japaneseProjects[item.id as keyof typeof japaneseProjects] })) : language === 'en'
  ? projects.map(item => ({ ...item, ...englishProjects[item.id as keyof typeof englishProjects] })) : projects;

/** Skill and tag labels that carry Korean wording in the source data. */
export const localizeTag = (tag: string, language: Language) => language === 'ko'
  ? tag
  : tag.replace('Oracle 쿼리 기반', language === 'ja' ? 'Oracle系SQL' : 'Oracle-style SQL');
