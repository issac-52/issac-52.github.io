import { projects } from '@/entities/project/model/data';
import { ArchDiagram, Bullets, CaseStudy, Choices, Decisions, Flow, Prose, Section, useT } from '@/widgets/case-study/ui/CaseStudy';

const source = 'https://github.com/issac-52/meter-admin';
const revision = `${source}/blob/04425a90bcf4f7d69107d6266fa18b9dbbcc4b8f`;
const videoUrl = projects.find(project => project.id === 'meter-admin')!.videoUrl!;

export function MeterAdminPage() {
  const t = useT();
  return <CaseStudy
    id="meter-admin"
    title={{ ko: '야장관리자', en: 'Field Survey Manager', ja: '現地調査管理システム' }}
    status={{ ko: '실서비스 운영 중 · 유지보수', en: 'Live in production · Maintained', ja: '本番運用中・保守' }}
    summary={{
      ko: '지방에서 직접 수도 조사를 하며 종이 야장(현장 기록지) 여러 장을 들고 다니던 업무를 옮겨 만든 관리 도구입니다. 계량기와 제수밸브, 공기밸브, 소화전 조사 대상을 Excel로 등록하면 현장에서 지침과 사진, 위치를 기록하고, 관리자가 진행 상황을 확인한 뒤 고객이 쓰던 Excel 양식 그대로 결과를 채워 제출합니다. 처음에는 혼자 쓰다가, 함께 일하는 업체가 공식 도구로 쓰고 있습니다.',
      en: 'A management tool I built while doing water surveys myself in the provinces, replacing the stack of paper field notes (yajang) I used to carry. Meter, valve and hydrant targets are imported from Excel, readings, photos and locations are recorded on site, and administrators review progress and export results into the customer’s own Excel template. I started as its only user; the partner company I work with now uses it as its official tool.',
      ja: '地方で自ら水道調査をしていた頃、紙の野帳（現場記録用紙）を何枚も持ち歩いていた業務を置き換えるために作った管理ツールです。メーターや仕切弁・空気弁・消火栓の調査対象をExcelで登録し、現場で指針・写真・位置を記録し、管理者が進捗を確認したうえで顧客のExcel様式のまま結果を書き込んで提出します。最初は自分一人で使っていましたが、現在は協力会社が公式ツールとして使っています。',
    }}
    role={{ ko: '외주 · 설계, 개발, 운영', en: 'Client work · Design, development and operation', ja: '受託・設計、開発、運用' }}
    stack={['Next.js 16', 'React 19', 'Supabase', 'Cloudflare R2', 'NAVER Maps', 'Claude Code']}
    links={[
      { href: source, label: { ko: 'GitHub', en: 'GitHub', ja: 'GitHub' } },
      { href: videoUrl, label: { ko: '시연 영상', en: 'Demo video', ja: 'デモ動画' } },
    ]}
  >
    <Section title={{ ko: '만든 배경과 채택 과정', en: 'Why I built it, and how it was adopted', ja: '作った背景と採用までの流れ' }}>
      <Prose>{{ ko: '전 회사를 퇴사한 뒤 지인의 일을 도우러 지방에서 상수도 수용가 조사를 직접 했습니다. 함께 일하던 조사원들은 B4 크기의 지도 20~30장과 수용가 주소·이름이 적힌 A4 기록지 20~30장을 차에 싣고 다니며, 지도를 일일이 확인하고 종이에 손으로 기록했습니다. 조사는 건당으로 돈을 받는 일이라 종이를 뒤지고 적는 시간이 곧 손해였고, 그 시간을 줄이려고 Claude Code로 바로 쓸 수 있는 웹앱을 만들었습니다.', en: 'After leaving my previous company, I spent some time in the provinces helping an acquaintance with water-meter surveys, doing the fieldwork myself. The other surveyors carried 20–30 B4 map sheets and 20–30 A4 sheets of addresses and names in their cars, checking the maps by hand and writing everything on paper. The work is paid per site, so every minute spent searching paper and writing was lost income. To cut that time, I used Claude Code to build a web app I could use right away.', ja: '前の会社を退職した後、知人の仕事を手伝うために地方で上水道の需要家調査を自ら行いました。一緒に働く調査員たちは、B4サイズの地図20〜30枚と、需要家の住所・氏名が書かれたA4の記録用紙20〜30枚を車に積んで回り、地図を一枚ずつ確認しながら紙に手書きで記録していました。調査は件数ごとの報酬なので、紙を探して書く時間はそのまま損失でした。その時間を減らすため、Claude Codeですぐに使えるWebアプリを作りました。' }}</Prose>
      <Flow steps={[
        { ko: '처음에는 혼자 쓰는 도구: Supabase에 데이터만 올리고 화면만 구성, 사진 저장소는 만들지 않음', en: 'Started as a tool just for me: data in Supabase and a front end, with no photo storage', ja: '最初は自分専用のツール：Supabaseにデータを置いて画面だけを作り、写真ストレージは作らない' },
        { ko: '제가 쓰는 모습을 본 다른 조사원들이 쓰고 싶어 해 프로토타입으로 배포', en: 'Other surveyors saw me using it and asked for it, so I deployed it as a prototype', ja: '私が使う様子を見た他の調査員が使いたいと言い、プロトタイプとして公開' },
        { ko: '협력 업체 담당자가 직원들이 정식으로 쓸 수 있게 해 달라고 요청', en: 'The partner company asked to make it an official tool for its staff', ja: '協力会社の担当者から、社員が正式に使えるようにしてほしいと依頼' },
        { ko: '사진 저장소(Cloudflare R2) 등 처음에 만들지 않았던 부분을 다시 설계', en: 'Redesigned what I had left out at first, starting with photo storage on Cloudflare R2', ja: '写真ストレージ（Cloudflare R2）など、最初に作らなかった部分を改めて設計' },
        { ko: '협력 업체 공식 도구로 채택, 이후 정산과 HWPX 출력을 더한 수도관리자로 확장', en: 'Adopted as the partner company’s official tool, later extended into the Water Operations Manager with settlement and HWPX export', ja: '協力会社の公式ツールとして採用され、その後、精算とHWPX出力を加えた水道現場業務管理システムへ拡張' },
        { ko: '2026년 5월부터 지금까지 업체 운영 담당자와 계속 소통하며 요청 반영, 오류 수정 등 유지보수와 관리 담당', en: 'From May 2026 to now, maintaining and managing it in ongoing contact with the company’s operations lead: shipping requests and fixing issues', ja: '2026年5月から現在まで、会社の運用担当者と継続的にやり取りしながら、要望の反映や不具合修正などの保守・管理を担当' },
      ]}/>
      <Prose>{{ ko: '처음부터 모든 기능을 만들지 않고, 실제 사용자가 생길 때 필요한 만큼 다시 설계한 것이 빠른 출시와 채택으로 이어졌습니다.', en: 'Not building everything up front, and redesigning only as much as real users needed, is what let it ship fast and get adopted.', ja: '最初からすべての機能を作らず、実際の利用者が現れたときに必要な分だけ設計し直したことが、素早いリリースと採用につながりました。' }}</Prose>
    </Section>

    <Section title={{ ko: '시스템 구성', en: 'Architecture', ja: 'システム構成' }}>
      <ArchDiagram width={760} height={300} label={{ ko: '야장관리자 시스템 구성도', en: 'Field Survey Manager architecture', ja: '現地調査管理システムの構成図' }}
        nodes={[
          { id: 'browser', x: 20, y: 135, w: 140, title: { ko: '브라우저', en: 'Browser', ja: 'ブラウザ' }, sub: { ko: '현장 휴대폰 · 사무실 PC', en: 'Field phone · office PC', ja: '現場のスマホ・事務所のPC' }, tone: 'soft' },
          { id: 'proxy', x: 200, y: 50, w: 160, title: 'proxy.ts', sub: { ko: '세션 확인 · 로그인 이동', en: 'Session check · login redirect', ja: 'セッション確認・ログイン誘導' } },
          { id: 'app', x: 390, y: 50, w: 170, title: 'app/admin', sub: { ko: '페이지 · API 라우트', en: 'Pages · API routes', ja: 'ページ・APIルート' } },
          { id: 'features', x: 290, y: 200, w: 180, title: 'features/*', sub: { ko: 'Server Actions · 업무 규칙', en: 'Server Actions · rules', ja: 'Server Actions・業務ルール' } },
          { id: 'supabase', x: 600, y: 25, w: 145, title: 'Supabase', sub: { ko: 'Auth · PostgreSQL', en: 'Auth · PostgreSQL', ja: 'Auth・PostgreSQL' }, tone: 'store' },
          { id: 'r2', x: 600, y: 135, w: 145, title: 'Cloudflare R2', sub: { ko: '조사 사진', en: 'Survey photos', ja: '調査写真' }, tone: 'store' },
          { id: 'naver', x: 600, y: 235, w: 145, title: 'NAVER Maps', sub: { ko: '지도 · 주소→좌표', en: 'Maps · geocoding', ja: '地図・住所→座標' }, tone: 'ext' },
        ]}
        edges={[
          { from: 'browser', to: 'proxy', label: { ko: '요청', en: 'request', ja: 'リクエスト' } },
          { from: 'proxy', to: 'app' },
          { from: 'app', to: 'features' },
          { from: 'features', to: 'supabase', label: { ko: '업무 데이터 · 사진 경로', en: 'records · photo paths', ja: '業務データ・写真パス' }, labelAt: 0.62 },
          { from: 'features', to: 'r2', label: { ko: '업로드 URL 발급', en: 'presigned URL', ja: 'アップロードURL発行' }, labelAt: 0.6 },
          { from: 'features', to: 'naver', label: { ko: '좌표 변환', en: 'geocoding', ja: '座標変換' }, labelAt: 0.62 },
          { from: 'browser', to: 'r2', label: { ko: '사진 직접 업로드', en: 'direct photo upload', ja: '写真を直接アップロード' }, dashed: true, labelAt: 0.42 },
        ]}
        groups={[{ x: 180, y: 15, w: 400, h: 270, label: { ko: 'Next.js 16 · Vercel', en: 'Next.js 16 · Vercel', ja: 'Next.js 16・Vercel' } }]}
        caption={{ ko: '사진은 서버를 거치지 않고 브라우저에서 R2로 바로 올리고, DB에는 경로만 남깁니다.', en: 'Photos go straight from the browser to R2; the database keeps only their paths.', ja: '写真はサーバーを経由せずブラウザからR2へ直接アップロードし、DBにはパスだけを残します。' }}
      />
      <ArchDiagram width={760} height={250} label={{ ko: '야장관리자 코드 구조', en: 'Field Survey Manager code structure', ja: '現地調査管理システムのコード構造' }}
        nodes={[
          { id: 'app', x: 20, y: 15, w: 720, h: 40, title: { ko: 'app/admin · 라우팅과 페이지', en: 'app/admin · routing and pages', ja: 'app/admin・ルーティングとページ' } },
          { id: 'auth', x: 20, y: 95, w: 165, title: 'auth', sub: { ko: '로그인 · 권한', en: 'Login · roles', ja: 'ログイン・権限' } },
          { id: 'meter', x: 205, y: 95, w: 165, title: 'meter-survey', sub: { ko: '수용가 조사', en: 'Consumer survey', ja: '需要家調査' } },
          { id: 'valve', x: 390, y: 95, w: 165, title: 'valve-survey', sub: { ko: '밸브 · 소화전 조사', en: 'Valves · hydrants', ja: 'バルブ・消火栓調査' } },
          { id: 'excel', x: 575, y: 95, w: 165, title: 'excel-manager', sub: { ko: 'Excel 입출력 · 원본 양식', en: 'Excel in/out · templates', ja: 'Excel入出力・元の様式' } },
          { id: 'shared', x: 20, y: 195, w: 720, h: 40, title: { ko: 'shared · Supabase·R2 클라이언트, 타입, 공통 메뉴', en: 'shared · Supabase/R2 clients, types, navigation', ja: 'shared・Supabase/R2クライアント、型、共通メニュー' } },
        ]}
        edges={[
          { from: 'app', to: 'auth' },
          { from: 'app', to: 'meter' },
          { from: 'app', to: 'valve' },
          { from: 'app', to: 'excel' },
          { from: 'auth', to: 'shared' },
          { from: 'meter', to: 'shared' },
          { from: 'valve', to: 'shared' },
          { from: 'excel', to: 'shared' },
        ]}
        caption={{ ko: '위에서 아래로만 가져다 씁니다. 조사 종류마다 다른 파싱 방식과 갱신 규칙은 각 기능 폴더 안에 모았습니다.', en: 'Imports only flow downward. Each survey type keeps its own parsing and update rules inside its feature folder.', ja: '依存は上から下へだけ流れます。調査の種類ごとに異なる解析方法と更新ルールは、それぞれの機能フォルダの中にまとめました。' }}
      />
    </Section>

    <Section title={{ ko: '왜 이렇게 선택했나', en: 'Why these choices', ja: 'なぜこの選択をしたか' }}>
      <Choices items={[
        {
          choice: { ko: 'Next.js + Supabase', en: 'Next.js + Supabase', ja: 'Next.js + Supabase' },
          over: { ko: '백엔드 서버를 따로 구축', en: 'building a separate backend server', ja: 'バックエンドサーバーを別途構築' },
          why: { ko: '현장 조사를 직접 하던 시기라 짧으면 하루, 길어도 이틀 안에 실제로 쓸 수 있어야 했습니다. Next.js는 이미 써 본 스택이라 화면을 빠르게 만들고 고칠 수 있었고, Supabase는 인증과 DB를 제공해 백엔드를 따로 만들지 않고 비용 없이 시작할 수 있었습니다.', en: 'I was doing the field surveys myself, so the tool had to be usable within a day or two. I already knew Next.js, so screens were quick to build and change, and Supabase provided auth and a database, so I could start with no separate backend and no cost.', ja: '自ら現場調査をしていた時期だったため、短ければ1日、長くても2日で実際に使える必要がありました。Next.jsは使い慣れたスタックで画面を素早く作って直せ、Supabaseは認証とDBを提供するので、バックエンドを別に作らず費用もかけずに始められました。' },
          cost: { ko: 'Excel 등록처럼 여러 건을 한 번에 바꾸는 작업이 하나의 트랜잭션으로 묶이지 않습니다.', en: 'Multi-row changes such as Excel imports are not wrapped in a single transaction.', ja: 'Excel登録のように複数件を一度に変える処理が、一つのトランザクションにまとまりません。' },
        },
        {
          choice: { ko: 'Cloudflare R2 (사진 저장소)', en: 'Cloudflare R2 for photos', ja: 'Cloudflare R2（写真ストレージ）' },
          over: { ko: 'Supabase Storage, S3, Google Drive', en: 'Supabase Storage, S3, Google Drive', ja: 'Supabase Storage、S3、Google Drive' },
          why: { ko: '혼자 쓸 때는 비용 위험이 없었지만, 함께 일하는 업체가 공식으로 쓰기로 하면서 사진 저장소를 다시 검토했습니다. 비용을 비교해 보니 R2가 Supabase Storage나 S3보다 훨씬 가볍고 쌌고, Google Drive보다 개발과 연동이 쉬웠습니다.', en: 'Cost was no risk while I was the only user, but when the partner company decided to adopt the tool I re-evaluated photo storage. Compared on cost, R2 was much lighter and cheaper than Supabase Storage or S3, and easier to develop against and integrate than Google Drive.', ja: '一人で使っていた頃は費用のリスクはありませんでしたが、協力会社が公式に使うことになり、写真ストレージを見直しました。費用を比較するとR2はSupabase StorageやS3よりはるかに軽くて安く、Google Driveより開発と連携が簡単でした。' },
          cost: { ko: '사진 파일과 DB 기록이 서로 다른 곳에 저장돼, 둘의 일치를 따로 신경 써야 합니다.', en: 'Photo files and database records live in different places, so keeping them in sync is a separate concern.', ja: '写真ファイルとDBの記録が別々の場所に保存されるため、両者の一致を別途気にする必要があります。' },
        },
        {
          choice: { ko: 'NAVER 지도', en: 'NAVER Maps', ja: 'NAVER地図' },
          over: { ko: 'Google 지도', en: 'Google Maps', ja: 'Google マップ' },
          why: { ko: '집 주소로 계량기 위치를 찾아야 해서 국내 주소 검색이 정확한 지도가 필요했습니다. 개발 당시 국내에서는 Google 지도를 이 용도로 쓰기 어려웠고, 함께 일하는 사람들도 모두 NAVER 지도로 길을 찾고 있어 가장 익숙했습니다.', en: 'Meters are found from home addresses, so accurate Korean address search mattered. At the time Google Maps was hard to use for this in Korea, and everyone on the team already navigated with NAVER Maps.', ja: '各戸の住所からメーターの位置を探すため、韓国の住所検索が正確な地図が必要でした。開発当時、韓国ではこの用途でGoogleマップを使うのは難しく、一緒に働く人たちも皆NAVER地図で道を調べていたため最も慣れていました。' },
          cost: { ko: '좌표로 바꾸지 못한 주소는 지도에 나오지 않습니다.', en: 'Addresses that fail geocoding do not appear on the map.', ja: '座標に変換できなかった住所は地図に表示されません。' },
        },
      ]}/>
    </Section>

    <Section title={{ ko: '설계에서 중요하게 본 것', en: 'Key design decisions', ja: '設計で重視したこと' }}>
      <Decisions items={[
        {
          title: { ko: '다시 업로드해도 현장 입력값은 지킨다', en: 'Re-imports never overwrite field work', ja: '再アップロードしても現場の入力値は守る' },
          body: { ko: '수용가 Excel은 블록과 도면번호로 기존 행과 대조해 이름, 주소, 구계량기번호, 최종지침, 블록만 갱신합니다. 조사값과 사진은 건드리지 않고, 파일에 없는 행도 지우지 않습니다. 밸브는 블록·밸브번호로 매칭하는 별도 규칙을 둡니다.', en: 'Consumer imports match existing rows by block and row number and update only name, address, old meter number, final reading and block. Survey values and photos are untouched, and rows missing from the file are kept. Valves use their own matching rule by block and valve number.', ja: '需要家のExcelはブロックと図面番号で既存の行と照合し、氏名・住所・旧メーター番号・最終指針・ブロックだけを更新します。調査値と写真には触れず、ファイルにない行も削除しません。バルブはブロックとバルブ番号で照合する別のルールを持ちます。' },
        },
        {
          title: { ko: '제출 양식은 원본 그대로', en: 'Deliver in the customer’s own template', ja: '提出様式は元のまま' },
          body: { ko: '통합문서를 새로 만들지 않고, 원본 파일의 시트 XML에 값만 채웁니다. 고객이 쓰던 서식과 레이아웃이 그대로 유지됩니다.', en: 'Instead of rebuilding the workbook, values are written into the original file’s sheet XML, so the customer’s formatting and layout stay intact.', ja: 'ブックを新しく作らず、元ファイルのシートXMLに値だけを書き込みます。顧客が使っていた書式とレイアウトがそのまま残ります。' },
        },
        {
          title: { ko: '업무 데이터와 사진 분리', en: 'Records and photos stored separately', ja: '業務データと写真を分離' },
          body: { ko: 'PostgreSQL에는 업무 데이터와 사진 참조만 두고, 이미지는 R2에 저장합니다. 수용가는 사진 4장, 밸브는 2장까지 관리합니다.', en: 'PostgreSQL holds business records and photo references; images live in R2. Consumers keep up to four photos and valves up to two.', ja: 'PostgreSQLには業務データと写真の参照だけを置き、画像はR2に保存します。需要家は写真4枚、バルブは2枚まで管理します。' },
        },
        {
          title: { ko: '현장과 사무실이 같은 데이터를 본다', en: 'One dataset for field and office', ja: '現場と事務所が同じデータを見る' },
          body: { ko: 'PC와 모바일에서 같은 조사 화면에 접근하고, 지도에서 위치를 바로 확인합니다.', en: 'Desktop and mobile reach the same survey screens, with locations visible on the map.', ja: 'PCとモバイルから同じ調査画面にアクセスし、地図で位置をすぐに確認できます。' },
        },
      ]}/>
    </Section>

    <Section title={{ ko: 'Claude Code로 개발한 방식', en: 'How I worked with Claude Code', ja: 'Claude Codeでの開発' }}>
      <Prose>{{ ko: '구현은 Claude Code와 함께 진행하고, 요구사항, 데이터 보존 범위, 완료 기준, 운영 반영은 제가 결정했습니다.', en: 'Implementation was done with Claude Code; requirements, data-preservation scope, acceptance criteria and production releases were my decisions.', ja: '実装はClaude Codeと進め、要件・データの保持範囲・完了基準・本番反映は私が決めました。' }}</Prose>
      <Bullets items={[
        { ko: 'Excel 처리를 바꾸기 전에 보존할 값과 갱신할 값을 먼저 정리합니다.', en: 'Define what to preserve and what to update before changing Excel logic.', ja: 'Excel処理を変える前に、保持する値と更新する値を先に整理します。' },
        { ko: 'AI가 만든 변경은 기존 업무 규칙과 소스에 대조해 검토합니다.', en: 'Review AI-written changes against existing business rules and code.', ja: 'AIが書いた変更は、既存の業務ルールとソースに照らしてレビューします。' },
        { ko: '운영 반영 전 업로드, 추출, 권한, 사진, 지도를 실제 시나리오로 확인합니다.', en: 'Check imports, exports, roles, photos and maps with real scenarios before release.', ja: '本番反映の前に、取り込み・出力・権限・写真・地図を実際のシナリオで確認します。' },
      ]}/>
    </Section>

    <Section title={{ ko: '알고 있는 한계', en: 'Known limits', ja: '把握している限界' }}>
      <Bullets items={[
        { ko: 'Excel 등록은 신규 추가와 기존 갱신이 별도 요청이라, 중간에 실패하면 일부만 반영될 수 있습니다. 운영 데이터에 올리기 전에 백업하고 전후를 대조합니다.', en: 'Excel import sends inserts and updates as separate requests, so a failure midway can leave a partial result. Before touching production data I take a backup and compare before and after.', ja: 'Excelの登録は新規追加と既存更新が別々のリクエストなので、途中で失敗すると一部だけ反映される可能性があります。本番データに反映する前にバックアップを取り、前後を照合します。' },
        { ko: '사진 업로드(R2)와 DB 기록이 따로 일어나 한쪽만 성공할 수 있습니다.', en: 'The photo upload to R2 and the database record happen separately, so one can succeed without the other.', ja: '写真のアップロード（R2）とDBへの記録が別々に行われるため、片方だけ成功することがあります。' },
        { ko: '자동 테스트 없이 빌드와 실제 시나리오 확인에 의존합니다.', en: 'There is no automated test suite; releases rely on the build and real-scenario checks.', ja: '自動テストはなく、ビルドと実際のシナリオでの確認に頼っています。' },
        { ko: '이후 만든 수도관리자는 Spring Boot에서 업무 데이터를 트랜잭션으로 처리하고, 사진 삭제는 대기열과 재시도로 다루며, PostgreSQL 회귀 테스트를 갖추고 있습니다.', en: 'The later Water Operations Manager handles business data in Spring Boot transactions, deletes photos through a retrying queue, and has a PostgreSQL regression suite.', ja: 'その後に作った水道現場業務管理システムでは、業務データをSpring Bootのトランザクションで処理し、写真の削除はキューと再試行で扱い、PostgreSQLの回帰テストを備えています。' },
      ]}/>
    </Section>

    <Section title={{ ko: '업무 흐름', en: 'Workflow', ja: '業務フロー' }}>
      <Flow steps={[
        { ko: 'Excel로 수용가·밸브 목록 등록, 업로드 전 미리보기', en: 'Import consumer and valve lists from Excel, with a preview before upload', ja: 'Excelで需要家・バルブ一覧を登録し、アップロード前にプレビュー' },
        { ko: '블록 또는 지도에서 조사 대상 찾기', en: 'Find survey targets by block or on the map', ja: 'ブロックまたは地図から調査対象を探す' },
        { ko: '현장에서 지침·봉인·위치와 사진 기록', en: 'Record readings, seals, locations and photos on site', ja: '現場で指針・封印・位置と写真を記録' },
        { ko: '관리자가 진행 상황과 미완료 항목 확인', en: 'Administrators review progress and incomplete items', ja: '管理者が進捗と未完了の項目を確認' },
        { ko: '원본 Excel 양식에 결과를 채워 제출', en: 'Fill results into the original Excel template for delivery', ja: '元のExcel様式に結果を書き込んで提出' },
      ]}/>
    </Section>

    <Section title={{ ko: '시연 영상', en: 'Demo', ja: 'デモ' }}>
      <video className="cs-video" src={videoUrl} controls playsInline preload="none" aria-label={t({ ko: '야장관리자 시연 영상', en: 'Field Survey Manager demo', ja: '現地調査管理システムのデモ動画' })}/>
    </Section>

    <Section title={{ ko: '소스', en: 'Source', ja: 'ソース' }}>
      <div className="cs-inline-links">{([
        [`${revision}/features/meter-survey/api/actions.ts`, { ko: '수용가 갱신 규칙', en: 'Import rules', ja: '需要家の更新ルール' }],
        [`${revision}/features/excel-manager/api/template-fill.ts`, { ko: '원본 양식 채우기', en: 'Template export', ja: '元の様式への書き込み' }],
        [`${revision}/ARCHITECTURE.md`, { ko: '아키텍처 문서', en: 'Architecture notes', ja: 'アーキテクチャ文書' }],
        [`${revision}/CLAUDE.md`, { ko: 'AI 협업 규칙', en: 'AI collaboration rules', ja: 'AI協業ルール' }],
      ] as const).map(([href, label]) => <a key={href} href={href} target="_blank" rel="noreferrer">{t(label)} ↗</a>)}</div>
    </Section>
  </CaseStudy>;
}
