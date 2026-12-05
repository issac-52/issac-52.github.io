import { ArchDiagram, Bullets, CaseStudy, Choices, Decisions, Flow, Section } from '@/widgets/case-study/ui/CaseStudy';

export function WeeklyBlogPage() {
  return <CaseStudy
    id="weekly-blog"
    title={{ ko: 'Browinfo · 주간 매거진', en: 'Browinfo · Weekly Magazine', ja: 'Browinfo · 週刊マガジン' }}
    status={{ ko: '공개 운영 중 · browinfo.com', en: 'Live at browinfo.com', ja: '公開運用中・browinfo.com' }}
    summary={{
      ko: 'ChatGPT로 작성한 주간 기사를 받아 출처를 자동으로 검사하고, 통과한 글은 바로 발행하는 매거진입니다. 처음에는 모든 글을 관리자가 승인했지만, 운영해 보니 글마다 수정, 출처 재검사, 저장, 발행을 반복하느라 발행이 밀려서 자동 검사를 통과한 글은 즉시 발행하도록 바꿨습니다.',
      en: 'A weekly magazine that takes articles written in ChatGPT, checks their sources automatically and publishes the ones that pass. Every article used to need administrator approval, but in practice editing, re-checking sources, saving and publishing each one delayed issues, so articles that pass the automated checks now go live immediately.',
      ja: 'ChatGPTで書いた週刊記事を受け取り、出典を自動で検査し、通過した記事をすぐに公開するマガジンです。当初はすべての記事を管理者が承認していましたが、運用してみると記事ごとに修正・出典の再検査・保存・公開を繰り返すために公開が遅れたため、自動検査を通過した記事は即時公開するように変えました。',
    }}
    role={{ ko: '개인 프로젝트 · 설계, 개발, 운영', en: 'Personal project · Design, development and operation', ja: '個人開発・設計、開発、運用' }}
    stack={['Next.js 16', 'TypeScript', 'Supabase', 'Vercel', 'OAuth / MCP']}
    links={[
      { href: 'https://www.browinfo.com/', label: { ko: '사이트', en: 'Website', ja: 'サイト' } },
      { href: 'https://github.com/issac-52/weekly-blog', label: { ko: 'GitHub', en: 'GitHub' } },
    ]}
  >
    <Section title={{ ko: '시스템 구성', en: 'Architecture', ja: 'システム構成' }}>
      <ArchDiagram width={780} height={290} label={{ ko: 'Browinfo 시스템 구성도', en: 'Browinfo architecture', ja: 'Browinfoの構成図' }}
        nodes={[
          { id: 'gpt', x: 20, y: 40, w: 160, title: 'ChatGPT', sub: { ko: '예약 실행 · 조사와 작성', en: 'Scheduled · research, writing', ja: '定期実行・調査と執筆' }, tone: 'ext' },
          { id: 'reader', x: 20, y: 210, w: 160, title: { ko: '독자', en: 'Readers', ja: '読者' }, sub: { ko: 'browinfo.com', en: 'browinfo.com', ja: 'browinfo.com' }, tone: 'soft' },
          { id: 'mcp', x: 220, y: 40, w: 170, title: 'MCP /mcp', sub: { ko: 'OAuth · 초안 도구 3개', en: 'OAuth · 3 draft tools', ja: 'OAuth・下書きツール3つ' } },
          { id: 'check', x: 420, y: 40, w: 170, title: { ko: '자동 검사', en: 'Automated checks', ja: '自動検査' }, sub: { ko: '출처 접근 · 근거 · 분량', en: 'sources · citations · length', ja: '出典・根拠・分量' } },
          { id: 'admin', x: 220, y: 125, w: 170, title: { ko: '관리자 화면', en: 'Admin screens', ja: '管理画面' }, sub: { ko: '승인 · 반려 · 출처 관리', en: 'approve · reject · sources', ja: '承認・差戻し・出典管理' } },
          { id: 'review', x: 410, y: 128, w: 90, title: { ko: '검토 대기', en: 'Review', ja: 'レビュー待ち' }, sub: { ko: '하나라도 실패', en: 'a check failed', ja: '一つでも失敗' } },
          { id: 'pub', x: 510, y: 128, w: 90, title: { ko: '발행', en: 'Published', ja: '公開' }, sub: { ko: '모두 통과', en: 'all passed', ja: 'すべて通過' } },
          { id: 'public', x: 220, y: 210, w: 170, title: { ko: '공개 페이지 · API', en: 'Public pages · API', ja: '公開ページ・API' }, sub: { ko: '발행본만 조회', en: 'published only', ja: '公開済みのみ' } },
          { id: 'db', x: 640, y: 95, w: 130, title: 'Supabase', sub: { ko: '기사 · 이력 · 출처', en: 'articles · sources', ja: '記事・履歴・出典' }, tone: 'store' },
        ]}
        edges={[
          { from: 'gpt', to: 'mcp' },
          { from: 'mcp', to: 'check' },
          { from: 'check', to: 'review' },
          { from: 'check', to: 'pub' },
          { from: 'admin', to: 'review' },
          { from: 'pub', to: 'public' },
          { from: 'reader', to: 'public' },
          { from: 'check', to: 'db' },
        ]}
        groups={[{ x: 200, y: 15, w: 410, h: 265, label: { ko: 'Next.js 16 · Vercel', en: 'Next.js 16 · Vercel', ja: 'Next.js 16・Vercel' } }]}
        caption={{ ko: 'ChatGPT에 준 권한은 초안 제출뿐입니다. 토큰은 /mcp 전용·초안 쓰기 범위·지정 관리자로 묶여 있어 관리자 API에는 쓸 수 없고, 승인·발행 도구도 없습니다.', en: 'ChatGPT can only submit drafts. Its token is bound to the /mcp audience, a drafts:write scope and one administrator, so it cannot call admin APIs, and there are no approve or publish tools.', ja: 'ChatGPTに与えた権限は下書きの提出だけです。トークンは/mcp専用・下書き書き込みの範囲・指定した管理者に限定されており、管理者APIには使えず、承認・公開のツールもありません。' }}
      />
    </Section>

    <Section title={{ ko: '왜 이렇게 선택했나', en: 'Why these choices', ja: 'なぜこの選択をしたか' }}>
      <Choices items={[
        {
          choice: { ko: '글은 ChatGPT에서 쓰고, 사이트는 초안만 받기', en: 'Write in ChatGPT; the site only receives drafts', ja: '記事はChatGPTで書き、サイトは下書きを受け取るだけ' },
          over: { ko: '사이트가 유료 LLM API와 예약 작업으로 직접 생성', en: 'the site calling a paid LLM API on a schedule', ja: 'サイトが有料LLM APIと定期実行で直接生成' },
          why: { ko: '유료 API 호출과 예약 생성 코드를 없애 비용이 들지 않습니다. 연결 도구에는 승인·발행 도구가 없고, 발행 여부는 서버의 자동 검사가 정합니다.', en: 'Removing paid API calls and scheduled generation removes that cost. The connected tool has no approve or publish tools; the server’s automated checks decide what gets published.', ja: '有料APIの呼び出しと定期生成のコードをなくしたため、費用がかかりません。連携ツールには承認・公開のツールがなく、公開するかどうかはサーバーの自動検査が決めます。' },
          cost: { ko: 'ChatGPT 연결을 위해 OAuth 서버 설정이 필요하고, 사용한 Supabase 기능은 아직 베타입니다.', en: 'The ChatGPT connection needs an OAuth server setup, and the Supabase feature it uses is still in beta.', ja: 'ChatGPT連携のためにOAuthサーバーの設定が必要で、使っているSupabaseの機能はまだベータです。' },
        },
        {
          choice: { ko: '자동 검사를 통과하면 즉시 발행', en: 'Publish immediately when automated checks pass', ja: '自動検査を通過すれば即時公開' },
          over: { ko: '모든 글을 관리자가 승인', en: 'administrator approval for every article', ja: 'すべての記事を管理者が承認' },
          why: { ko: '운영해 보니 글마다 수정, 출처 재검사, 저장, 발행 네 단계를 거쳐야 해서 발행이 계속 밀렸습니다. 사람이 하던 확인 중 기계가 판단할 수 있는 출처 접근·문단 근거·분량만 남기고, 통과한 글은 바로 발행합니다.', en: 'In practice every article needed four steps (edit, re-check sources, save, publish), and issues kept slipping. I kept only the checks a machine can decide (source access, citations, length) and publish whatever passes.', ja: '運用してみると、記事ごとに修正・出典の再検査・保存・公開の4段階が必要で、公開が遅れ続けました。人が行っていた確認のうち機械で判断できる出典へのアクセス・段落の根拠・分量だけを残し、通過した記事はすぐに公開します。' },
          cost: { ko: '사실·맥락·이용 조건을 사람이 보지 않은 글이 공개될 수 있습니다. 그래서 자동 발행에서는 이미지·표를 쓰지 않고 인용을 최소로 하도록 작성 지침을 바꿨고, 문제가 있는 글은 관리 화면에서 반려해 내립니다.', en: 'Articles can go live without a person checking facts, context or usage terms. To limit that, the writing instructions now forbid images and tables and keep quotes minimal, and problem articles are rejected from the admin screen.', ja: '事実・文脈・利用条件を人が確認していない記事が公開され得ます。そのため自動公開では画像や表を使わず引用を最小限にするよう執筆指示を変え、問題のある記事は管理画面で差し戻して取り下げます。' },
        },
        {
          choice: { ko: 'Supabase Auth + 관리자 이메일 허용 목록', en: 'Supabase Auth with an admin email allowlist', ja: 'Supabase Auth＋管理者メールの許可リスト' },
          over: { ko: '공개 회원가입과 역할 관리', en: 'public sign-up with role management', ja: '一般会員登録とロール管理' },
          why: { ko: '쓰기 권한이 필요한 사람은 관리자뿐이라, 가입 기능 없이 허용 목록에 있는 계정만 관리 화면에 들어오게 했습니다.', en: 'Only administrators need write access, so there is no sign-up; only allowlisted accounts reach the admin screens.', ja: '書き込み権限が必要なのは管理者だけなので、登録機能を置かず、許可リストにあるアカウントだけが管理画面に入れるようにしました。' },
        },
      ]}/>
    </Section>

    <Section title={{ ko: '설계에서 중요하게 본 것', en: 'Key design decisions', ja: '設計で重視したこと' }}>
      <Decisions items={[
        {
          title: { ko: '검사를 통과하지 못한 글은 공개하지 않는다', en: 'Nothing that fails the checks goes live', ja: '検査を通過しない記事は公開しない' },
          body: { ko: '출처 링크에 접근할 수 없거나 문단에 출처 표시가 빠졌으면 검토 대기로 남기고, 어떤 검사에서 보류됐는지 기록합니다. 출처로 쓸 수 있는 도메인은 관리 화면에서 추가·수정·비활성화합니다.', en: 'If a source link is unreachable or a section has no citation, the article waits for review with the failed check recorded. Allowed source domains are managed in the admin screen.', ja: '出典リンクにアクセスできない、または段落に出典表示がない場合はレビュー待ちとし、どの検査で保留になったかを記録します。出典に使えるドメインは管理画面で追加・更新・無効化します。' },
        },
        {
          title: { ko: '자동 발행은 켜고 끌 수 있게', en: 'Auto-publish can be switched off', ja: '自動公開はオン・オフできるように' },
          body: { ko: '자동 발행은 환경변수로 켜고 끕니다. 꺼 두면 모든 글이 예전처럼 검토 대기로 들어가고, 초안을 저장하는 DB 함수는 발행 외의 상태를 모두 검토 대기로 저장합니다.', en: 'Auto-publish is controlled by an environment variable. When it is off, every article goes to review as before, and the database ingest function stores any status other than published as review.', ja: '自動公開は環境変数でオン・オフします。オフにするとすべての記事が以前のようにレビュー待ちとなり、下書きを保存するDB関数は公開以外のステータスをすべてレビュー待ちとして保存します。' },
        },
        {
          title: { ko: 'AI 연결에는 초안 제출 권한만 준다', en: 'The AI connection can only submit drafts', ja: 'AI連携には下書き提出の権限だけを与える' },
          body: { ko: 'MCP에는 초안 맥락 조회, 제출, 상태 확인 세 가지 도구만 있습니다. 토큰의 발급자, 대상(/mcp), 만료, 지정 관리자, 전용 클라이언트, 초안 쓰기 범위를 모두 확인하고, 같은 토큰을 관리자 API에 보내도 관리자 세션을 대신하지 않습니다.', en: 'The MCP server exposes only three tools: draft context, submit and status. Each token’s issuer, audience (/mcp), expiry, designated admin, dedicated client and drafts:write scope are all checked, and the same token sent to an admin API never stands in for an admin session.', ja: 'MCPには下書きの文脈取得・提出・状態確認の3つのツールしかありません。トークンの発行者・対象（/mcp）・有効期限・指定管理者・専用クライアント・下書き書き込みの範囲をすべて確認し、同じトークンを管理者APIに送っても管理者セッションの代わりにはなりません。' },
        },
        {
          title: { ko: '출처 검사가 내부망을 건드리지 않게', en: 'Source checks never reach internal networks', ja: '出典検査が内部ネットワークに触れないように' },
          body: { ko: '출처 접근 검사는 요청 전에 DNS 결과를 확인해 사설·루프백 주소를 막고, 리디렉션마다 다시 검사합니다. 응답 크기와 시간에도 제한을 둡니다.', en: 'Before fetching a source, the DNS result is checked to block private and loopback addresses, and every redirect is checked again. Response size and time are capped.', ja: '出典へのアクセス検査では、リクエスト前にDNSの結果を確認してプライベート・ループバックのアドレスを遮断し、リダイレクトのたびに再検査します。応答のサイズと時間にも制限を設けています。' },
        },
        {
          title: { ko: '재시도해도 중복되지 않는다', en: 'Retries never duplicate', ja: '再送しても重複しない' },
          body: { ko: '주간 실행 키를 멱등 키로 써서, 같은 주의 초안이 다시 들어와도 한 번만 저장됩니다.', en: 'A weekly run key acts as an idempotency key, so a retried submission for the same week is stored once.', ja: '週単位の実行キーを冪等キーとして使い、同じ週の下書きが再送されても一度だけ保存されます。' },
        },
      ]}/>
    </Section>

    <Section title={{ ko: '알고 있는 한계', en: 'Known limits', ja: '把握している限界' }}>
      <Bullets items={[
        { ko: '자동 발행된 글은 사실, 맥락, 이용 조건을 사람이 확인하지 않은 채 공개될 수 있습니다. 문제가 있으면 관리 화면에서 반려해 내립니다.', en: 'Auto-published articles can go live without a person checking facts, context or usage terms; problem articles are rejected from the admin screen.', ja: '自動公開された記事は、事実・文脈・利用条件を人が確認しないまま公開される可能性があります。問題があれば管理画面で差し戻して取り下げます。' },
        { ko: '출처 자동 검사는 원문에 접근할 수 있는지만 봅니다. 사실의 진위나 재사용 권리를 판정하지는 않습니다.', en: 'The automated source check only confirms the page is reachable; it does not judge accuracy or reuse rights.', ja: '出典の自動検査は原文にアクセスできるかだけを確認し、事実の真偽や再利用の権利は判定しません。' },
        { ko: 'ChatGPT 연결에 쓰는 Supabase OAuth 서버 기능은 아직 베타입니다.', en: 'The Supabase OAuth server feature behind the ChatGPT connection is still in beta.', ja: 'ChatGPT連携に使っているSupabaseのOAuthサーバー機能はまだベータです。' },
        { ko: '기존 콘텐츠를 옮기는 가져오기 스크립트는 여러 테이블을 한 트랜잭션으로 묶지 않아, 네트워크 오류 시 일부만 들어갈 수 있습니다. 같은 파일로 다시 실행해도 중복은 생기지 않습니다.', en: 'The content import script does not wrap its tables in one transaction, so a network error can leave a partial import; re-running the same file never duplicates.', ja: '既存コンテンツを移す取り込みスクリプトは複数のテーブルを一つのトランザクションにまとめていないため、ネットワークエラー時に一部だけ入る可能性があります。同じファイルで再実行しても重複は生じません。' },
      ]}/>
    </Section>

    <Section title={{ ko: '업무 흐름', en: 'Workflow', ja: '業務フロー' }}>
      <Flow steps={[
        { ko: 'ChatGPT에서 쓴 초안이 OAuth로 보호된 MCP/API로 들어옴', en: 'Drafts written in ChatGPT arrive through an OAuth-protected MCP/API', ja: 'ChatGPTで書いた下書きがOAuthで保護されたMCP/API経由で届く' },
        { ko: '출처 접근, 문단별 근거 표시, 요약·본문 분량을 자동 검사', en: 'Source access, per-section citations and length are checked automatically', ja: '出典へのアクセス、段落ごとの根拠表示、要約・本文の分量を自動検査' },
        { ko: '모두 통과하면 즉시 발행', en: 'Articles that pass are published immediately', ja: 'すべて通過すれば即時公開' },
        { ko: '하나라도 실패하면 검토 대기로 남기고 보류 사유 기록', en: 'Anything that fails waits for review with the reason recorded', ja: '一つでも失敗すればレビュー待ちとし、保留理由を記録' },
        { ko: '발행된 글도 관리자가 반려하면 사이트에서 내려감', en: 'Administrators can still reject a published article to take it down', ja: '公開済みの記事も管理者が差し戻せばサイトから外れる' },
      ]}/>
    </Section>

  </CaseStudy>;
}
