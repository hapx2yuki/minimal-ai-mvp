// =============================================================
// Minimal AI MVP - Seed Data
// Rich Japanese demo data for all entities
// =============================================================

import {
  Ticket, Customer, AIAgent, TrainingSession,
  KnowledgeArticle, Integration, Message, AnalyticsSnapshot,
} from './types';

// ===== CUSTOMERS (10+ records) =====
export const customers: Customer[] = [
  { id: 'cust-001', name: '田中太郎', email: 'tanaka@example.com', company: '株式会社田中商事', phone: '090-1234-5678', total_tickets: 5, avg_csat: 4.2, created_at: '2025-12-01T09:00:00+09:00' },
  { id: 'cust-002', name: '佐藤花子', email: 'sato@example.com', company: null, phone: '080-2345-6789', total_tickets: 3, avg_csat: 4.8, created_at: '2025-12-05T10:30:00+09:00' },
  { id: 'cust-003', name: '鈴木一郎', email: 'suzuki@example.com', company: '鈴木電子株式会社', phone: '070-3456-7890', total_tickets: 7, avg_csat: 3.9, created_at: '2025-12-10T14:00:00+09:00' },
  { id: 'cust-004', name: '高橋美咲', email: 'takahashi@example.com', company: null, phone: '090-4567-8901', total_tickets: 2, avg_csat: 5.0, created_at: '2025-12-15T11:00:00+09:00' },
  { id: 'cust-005', name: '伊藤健太', email: 'ito@example.com', company: '伊藤物産合同会社', phone: '080-5678-9012', total_tickets: 4, avg_csat: 4.0, created_at: '2025-12-20T08:30:00+09:00' },
  { id: 'cust-006', name: '渡辺真理', email: 'watanabe@example.com', company: null, phone: '090-6789-0123', total_tickets: 1, avg_csat: 4.5, created_at: '2026-01-05T13:00:00+09:00' },
  { id: 'cust-007', name: '山本大輔', email: 'yamamoto@example.com', company: '山本デザイン事務所', phone: '070-7890-1234', total_tickets: 6, avg_csat: 3.7, created_at: '2026-01-10T15:30:00+09:00' },
  { id: 'cust-008', name: '中村あかり', email: 'nakamura@example.com', company: null, phone: '080-8901-2345', total_tickets: 3, avg_csat: 4.6, created_at: '2026-01-15T09:45:00+09:00' },
  { id: 'cust-009', name: '小林裕子', email: 'kobayashi@example.com', company: '小林クリエイティブ株式会社', phone: '090-9012-3456', total_tickets: 8, avg_csat: 4.1, created_at: '2026-01-20T10:00:00+09:00' },
  { id: 'cust-010', name: '加藤翔', email: 'kato@example.com', company: null, phone: '070-0123-4567', total_tickets: 2, avg_csat: 4.9, created_at: '2026-01-25T16:00:00+09:00' },
  { id: 'cust-011', name: '吉田麻衣', email: 'yoshida@example.com', company: '吉田ファッション株式会社', phone: '080-1122-3344', total_tickets: 4, avg_csat: 4.3, created_at: '2026-02-01T11:00:00+09:00' },
  { id: 'cust-012', name: '松本隆', email: 'matsumoto@example.com', company: null, phone: '090-5566-7788', total_tickets: 1, avg_csat: 3.5, created_at: '2026-02-10T14:30:00+09:00' },
];

// ===== AI AGENTS (3 records) =====
export const aiAgents: AIAgent[] = [
  {
    id: 'agent-001',
    name: '汎用サポートエージェント',
    description: '全カテゴリの顧客問い合わせに対応する汎用AIエージェントです。Planner-Research-Actionパイプラインにより、FAQ検索、注文確認、一般的な問い合わせへの自動応答を行います。丁寧語を基本とし、顧客のトーンに応じて敬語レベルを動的に調整します。',
    status: '稼働中',
    automation_rate: 87.5,
    csat_score: 4.3,
    total_resolved: 1245,
    category_scope: ['商品問い合わせ', '支払い', 'キャンセル', 'その他'],
    keigo_level: '丁寧語',
    created_at: '2025-11-01T09:00:00+09:00',
  },
  {
    id: 'agent-002',
    name: '返品スペシャリスト',
    description: '返品・交換・返金処理を専門に扱うAIエージェントです。返品ポリシーの自動適用、返金額の計算、返品ラベルの自動発行を行います。Shopify Japan APIとの連携により、注文情報の即時照会と返金処理を自動実行します。',
    status: '稼働中',
    automation_rate: 92.3,
    csat_score: 4.6,
    total_resolved: 856,
    category_scope: ['返品', '注文変更'],
    keigo_level: '尊敬語',
    created_at: '2025-11-15T10:00:00+09:00',
  },
  {
    id: 'agent-003',
    name: '配送トラッカー',
    description: '配送状況の確認・追跡・配送トラブル対応を専門に扱うAIエージェントです。ヤマト運輸・佐川急便のAPIと連携し、リアルタイムの配送ステータス取得、配達日時変更、不在票対応を自動化します。',
    status: 'トレーニング中',
    automation_rate: 78.9,
    csat_score: 4.1,
    total_resolved: 623,
    category_scope: ['配送'],
    keigo_level: '丁寧語',
    created_at: '2025-12-01T11:00:00+09:00',
  },
];

// ===== TICKETS (15+ records) =====
export const tickets: Ticket[] = [
  { id: 'TK-001', subject: '返品リクエスト - サイズが合わない', description: '先日購入したワンピース（注文番号: ORD-2026-1234）ですが、Mサイズを注文したのにLサイズが届きました。正しいサイズへの交換をお願いしたいです。商品は未着用で、タグも付いたままです。', status: '解決済み', priority: '中', category: '返品', customer_id: 'cust-001', agent_id: 'agent-002', csat_score: 5, created_at: '2026-01-15T09:00:00+09:00', updated_at: '2026-01-15T09:45:00+09:00' },
  { id: 'TK-002', subject: '配送状況の確認', description: '注文番号ORD-2026-1456の商品がまだ届きません。追跡番号を教えていただけますでしょうか。注文してから5日が経過しており、お届け予定日を過ぎています。', status: 'AI対応中', priority: '高', category: '配送', customer_id: 'cust-002', agent_id: 'agent-003', csat_score: null, created_at: '2026-01-20T14:30:00+09:00', updated_at: '2026-01-20T14:35:00+09:00' },
  { id: 'TK-003', subject: 'サイズ交換希望', description: 'スニーカー（商品コード: SH-BK-26）を購入しましたが、少し小さく感じます。26.5cmへの交換は可能でしょうか。在庫状況も合わせて教えていただけると助かります。', status: '新規', priority: '中', category: '返品', customer_id: 'cust-003', agent_id: null, csat_score: null, created_at: '2026-02-01T10:00:00+09:00', updated_at: '2026-02-01T10:00:00+09:00' },
  { id: 'TK-004', subject: '注文キャンセル依頼', description: '本日注文した商品（注文番号: ORD-2026-1789）をキャンセルしたいです。間違えて2点注文してしまいました。まだ発送されていなければキャンセル処理をお願いします。', status: '解決済み', priority: '高', category: 'キャンセル', customer_id: 'cust-004', agent_id: 'agent-001', csat_score: 5, created_at: '2026-02-03T16:00:00+09:00', updated_at: '2026-02-03T16:15:00+09:00' },
  { id: 'TK-005', subject: '商品の色が違う', description: 'ネイビーのトートバッグを注文しましたが、ブラックが届きました。写真を添付しますので確認いただけますでしょうか。正しい商品への交換を希望します。', status: 'エスカレーション', priority: '高', category: '返品', customer_id: 'cust-005', agent_id: 'agent-002', csat_score: null, created_at: '2026-02-05T11:30:00+09:00', updated_at: '2026-02-05T14:00:00+09:00' },
  { id: 'TK-006', subject: '配送日時の変更', description: '明日届く予定の荷物（追跡番号: YMT-9876543210）ですが、受取日を2月10日の午後に変更していただけますでしょうか。不在のため受け取れません。', status: '解決済み', priority: '低', category: '配送', customer_id: 'cust-006', agent_id: 'agent-003', csat_score: 4, created_at: '2026-02-06T08:00:00+09:00', updated_at: '2026-02-06T08:20:00+09:00' },
  { id: 'TK-007', subject: '商品についての質問', description: 'ウールコート（商品コード: CT-WL-M）の素材について質問です。ドライクリーニングのみ対応でしょうか、それとも手洗いも可能ですか。また、縮みやすいかどうかも教えてください。', status: '解決済み', priority: '低', category: '商品問い合わせ', customer_id: 'cust-007', agent_id: 'agent-001', csat_score: 4, created_at: '2026-02-07T13:00:00+09:00', updated_at: '2026-02-07T13:10:00+09:00' },
  { id: 'TK-008', subject: '支払い方法の変更', description: 'クレジットカード決済で注文しましたが、コンビニ払いに変更したいです。注文番号はORD-2026-2001です。変更期限はいつまでですか。', status: '人間対応中', priority: '中', category: '支払い', customer_id: 'cust-008', agent_id: null, csat_score: null, created_at: '2026-02-08T15:45:00+09:00', updated_at: '2026-02-08T16:00:00+09:00' },
  { id: 'TK-009', subject: '注文内容の変更', description: '注文番号ORD-2026-2100のTシャツの色をホワイトからブラックに変更したいです。サイズはLのままで大丈夫です。まだ出荷前であれば対応可能でしょうか。', status: 'AI対応中', priority: '中', category: '注文変更', customer_id: 'cust-009', agent_id: 'agent-001', csat_score: null, created_at: '2026-02-10T09:30:00+09:00', updated_at: '2026-02-10T09:35:00+09:00' },
  { id: 'TK-010', subject: '破損商品の報告', description: '本日届いた陶器のマグカップ（注文番号: ORD-2026-2200）が割れていました。梱包状態の写真と破損箇所の写真を添付します。代替品の発送または返金をお願いします。', status: 'エスカレーション', priority: '緊急', category: '返品', customer_id: 'cust-010', agent_id: 'agent-002', csat_score: null, created_at: '2026-02-12T17:00:00+09:00', updated_at: '2026-02-12T17:30:00+09:00' },
  { id: 'TK-011', subject: 'ポイント残高の確認', description: '現在のポイント残高を確認したいです。先月の購入分のポイントがまだ反映されていないようです。注文番号はORD-2026-1900とORD-2026-1950です。', status: '解決済み', priority: '低', category: '支払い', customer_id: 'cust-001', agent_id: 'agent-001', csat_score: 4, created_at: '2026-02-13T10:00:00+09:00', updated_at: '2026-02-13T10:08:00+09:00' },
  { id: 'TK-012', subject: '再入荷通知のリクエスト', description: '人気商品のデニムジャケット（商品コード: DJ-BL-M）がSOLD OUTになっています。再入荷の予定はありますでしょうか。入荷時に通知を受け取りたいです。', status: 'クローズ', priority: '低', category: '商品問い合わせ', customer_id: 'cust-011', agent_id: 'agent-001', csat_score: 3, created_at: '2026-02-14T11:00:00+09:00', updated_at: '2026-02-15T09:00:00+09:00' },
  { id: 'TK-013', subject: '領収書の発行依頼', description: '注文番号ORD-2026-2300の領収書を発行していただけますでしょうか。宛名は「株式会社山本デザイン事務所」でお願いします。PDF形式でメールに送付いただけると助かります。', status: '解決済み', priority: '低', category: 'その他', customer_id: 'cust-007', agent_id: 'agent-001', csat_score: 5, created_at: '2026-02-16T14:00:00+09:00', updated_at: '2026-02-16T14:05:00+09:00' },
  { id: 'TK-014', subject: '配送先住所の変更', description: '注文番号ORD-2026-2400の配送先を東京都渋谷区神宮前1-2-3から東京都港区六本木4-5-6に変更したいです。まだ発送前であれば対応をお願いします。', status: '新規', priority: '高', category: '配送', customer_id: 'cust-003', agent_id: null, csat_score: null, created_at: '2026-02-18T08:00:00+09:00', updated_at: '2026-02-18T08:00:00+09:00' },
  { id: 'TK-015', subject: 'まとめ買い割引について', description: '同じ商品を5点以上購入する場合、割引はありますでしょうか。社員用のユニフォームとしてポロシャツを10枚購入したいと考えています。法人価格の設定があれば教えてください。', status: 'AI対応中', priority: '中', category: '商品問い合わせ', customer_id: 'cust-012', agent_id: 'agent-001', csat_score: null, created_at: '2026-02-20T10:30:00+09:00', updated_at: '2026-02-20T10:35:00+09:00' },
  { id: 'TK-016', subject: 'クーポンコードが使えない', description: 'メールで届いたクーポンコード「SPRING2026」を入力しましたが、「無効なクーポンです」と表示されます。有効期限は2月末までと記載されていましたが、使用条件を確認させてください。', status: '新規', priority: '中', category: '支払い', customer_id: 'cust-004', agent_id: null, csat_score: null, created_at: '2026-02-22T16:30:00+09:00', updated_at: '2026-02-22T16:30:00+09:00' },
  { id: 'TK-017', subject: '返金が反映されない', description: '2月5日に返品手続きが完了し、返金処理済みとの連絡をいただきましたが、2週間経過してもクレジットカードの明細に返金が反映されていません。返金状況を確認していただけますでしょうか。', status: '人間対応中', priority: '緊急', category: '返品', customer_id: 'cust-005', agent_id: null, csat_score: null, created_at: '2026-02-24T09:00:00+09:00', updated_at: '2026-02-24T10:00:00+09:00' },
];

// ===== TRAINING SESSIONS (5+ records) =====
export const trainingSessions: TrainingSession[] = [
  {
    id: 'ts-001',
    agent_id: 'agent-002',
    user_input: '返品期限を30日から14日に変更してください。セール商品については返品不可にしてください。',
    ai_response: '承知いたしました。返品ポリシーを以下のように更新します。\n\n【変更前】返品期限: 購入後30日以内\n【変更後】返品期限: 購入後14日以内\n\n【追加ルール】セール商品（割引率20%以上）については返品不可とします。\n\nこの変更を適用してもよろしいでしょうか。',
    status: '適用済み',
    trainer_name: '田中マネージャー',
    created_at: '2026-01-20T10:00:00+09:00',
  },
  {
    id: 'ts-002',
    agent_id: 'agent-001',
    user_input: 'お客様への挨拶文に季節の挨拶を追加してください。2月は「立春の候」を使ってください。',
    ai_response: '承知いたしました。応答テンプレートに季節の挨拶を追加します。\n\n【変更前】「お問い合わせいただきありがとうございます。」\n【変更後】「立春の候、お問い合わせいただきありがとうございます。」\n\n月別の季節挨拶テンプレートも設定いたしましょうか。',
    status: '適用済み',
    trainer_name: '佐藤リーダー',
    created_at: '2026-02-01T14:00:00+09:00',
  },
  {
    id: 'ts-003',
    agent_id: 'agent-003',
    user_input: '配送遅延時の補償として、次回使える500円クーポンを自動発行するようにしてください。',
    ai_response: '承知いたしました。配送遅延補償ルールを以下のように設定します。\n\n【条件】お届け予定日より2日以上遅延した場合\n【アクション】自動的に500円OFFクーポン（コード形式）を生成し、お詫びメールとともに送信\n【有効期限】発行日から30日間\n\nこのルールを適用してもよろしいでしょうか。',
    status: '保留',
    trainer_name: '田中マネージャー',
    created_at: '2026-02-10T11:00:00+09:00',
  },
  {
    id: 'ts-004',
    agent_id: 'agent-001',
    user_input: '「在庫切れ」の問い合わせには代替商品を3つ提案するようにしてください。',
    ai_response: '承知いたしました。在庫切れ時の代替商品提案ルールを追加します。\n\n【トリガー】顧客が在庫切れ商品について問い合わせた場合\n【アクション】\n1. 同カテゴリ・同価格帯の商品を最大3つ検索\n2. 各商品の特徴と価格を提示\n3. 在庫状況をリアルタイムで確認してから提案\n\nResearchエージェントの検索範囲を拡張する必要があります。',
    status: '適用済み',
    trainer_name: '鈴木チーフ',
    created_at: '2026-02-15T09:30:00+09:00',
  },
  {
    id: 'ts-005',
    agent_id: 'agent-002',
    user_input: '返品理由が「イメージと違う」の場合は、返送料をお客様負担にしてください。',
    ai_response: '承知いたしました。返品理由別の送料負担ルールを更新します。\n\n【イメージ違い・サイズ違い（お客様都合）】\n→ 返送料: お客様負担（着払い不可）\n\n【不良品・誤配送（当社都合）】\n→ 返送料: 当社負担（着払い伝票を送付）\n\nこの条件分岐を返品スペシャリストの判定ロジックに組み込みます。',
    status: '却下',
    trainer_name: '佐藤リーダー',
    created_at: '2026-02-20T16:00:00+09:00',
  },
  {
    id: 'ts-006',
    agent_id: 'agent-001',
    user_input: 'クーポンの有効期限切れに関する問い合わせは、特別に期限を7日延長して対応してください。',
    ai_response: '承知いたしました。クーポン有効期限延長ルールを追加します。\n\n【条件】クーポン有効期限切れから7日以内の問い合わせ\n【アクション】同等のクーポンを新規発行（有効期限: 発行日から7日間）\n【上限】1顧客あたり月1回まで\n\nこのルールを適用してもよろしいでしょうか。',
    status: '適用済み',
    trainer_name: '田中マネージャー',
    created_at: '2026-02-25T10:00:00+09:00',
  },
];

// ===== KNOWLEDGE ARTICLES (12+ records) =====
export const knowledgeArticles: KnowledgeArticle[] = [
  { id: 'ka-001', title: '返品・交換ポリシー', content: '商品到着後14日以内であれば、未使用・未開封の商品に限り返品・交換を承ります。セール商品（割引率20%以上）については返品不可となります。返品をご希望の場合は、カスタマーサポートまでご連絡ください。返送時の送料は、商品の不良や誤配送の場合は当社が負担いたします。お客様都合の返品の場合は、お客様のご負担となります。', category: '返品ポリシー', status: '公開', views: 1523, helpful_count: 342, created_at: '2025-11-01T09:00:00+09:00', updated_at: '2026-02-01T14:00:00+09:00' },
  { id: 'ka-002', title: '配送について', content: 'ご注文確定後、通常2-3営業日以内に発送いたします。配送はヤマト運輸または佐川急便にて行います。配送状況はマイページの注文履歴から追跡番号をご確認いただけます。お届け日時の指定も承ります。離島・一部地域は追加で1-2日お時間をいただく場合がございます。', category: 'FAQ', status: '公開', views: 2341, helpful_count: 567, created_at: '2025-11-01T09:00:00+09:00', updated_at: '2026-01-15T10:00:00+09:00' },
  { id: 'ka-003', title: 'お支払い方法', content: 'クレジットカード（VISA、Mastercard、JCB、American Express）、コンビニ決済、銀行振込、代金引換、PayPay、LINE Payに対応しております。クレジットカード決済は注文確定時に決済処理を行います。コンビニ決済はご注文から7日以内にお支払いください。期限を過ぎるとご注文は自動キャンセルとなります。', category: 'FAQ', status: '公開', views: 1876, helpful_count: 423, created_at: '2025-11-05T10:00:00+09:00', updated_at: '2026-01-20T11:00:00+09:00' },
  { id: 'ka-004', title: 'サイズガイド', content: '各商品ページにサイズ表を掲載しております。サイズ選びに迷われた場合は、普段着用されているサイズをお選びください。商品カテゴリごとのサイズ目安: トップス（S: 肩幅38cm / M: 肩幅41cm / L: 肩幅44cm）、ボトムス（S: ウエスト66cm / M: ウエスト72cm / L: ウエスト78cm）。モデル着用サイズも各商品ページにてご確認いただけます。', category: '商品情報', status: '公開', views: 3567, helpful_count: 890, created_at: '2025-11-10T11:00:00+09:00', updated_at: '2026-02-05T09:00:00+09:00' },
  { id: 'ka-005', title: 'ポイントプログラム', content: 'お買い上げ金額の3%をポイントとして付与いたします。ポイントは次回以降のお買い物で1ポイント=1円としてご利用いただけます。ポイントの有効期限は最終購入日から1年間です。会員ランクに応じてポイント還元率が変わります（シルバー: 5%、ゴールド: 7%、プラチナ: 10%）。', category: 'FAQ', status: '公開', views: 1245, helpful_count: 278, created_at: '2025-11-15T14:00:00+09:00', updated_at: '2026-01-10T15:00:00+09:00' },
  { id: 'ka-006', title: '会員登録・退会について', content: 'メールアドレスとパスワードで会員登録が可能です。会員登録は無料で、注文履歴の確認、お届け先の保存、ポイントの利用が可能になります。退会をご希望の場合は、マイページの「アカウント設定」から手続きいただけます。退会時に未使用のポイントは失効いたしますのでご注意ください。', category: 'FAQ', status: '公開', views: 987, helpful_count: 156, created_at: '2025-12-01T09:00:00+09:00', updated_at: '2026-01-05T10:00:00+09:00' },
  { id: 'ka-007', title: '不良品・誤配送の対応', content: '商品に不良があった場合、または注文と異なる商品が届いた場合は、商品到着後7日以内にカスタマーサポートまでご連絡ください。写真をお送りいただき、確認後に交換品の発送または返金処理を行います。返送料は当社が負担いたします。着払いにて返送をお願いいたします。', category: '返品ポリシー', status: '公開', views: 2109, helpful_count: 534, created_at: '2025-12-05T10:00:00+09:00', updated_at: '2026-02-10T11:00:00+09:00' },
  { id: 'ka-008', title: 'ラッピング・ギフト包装', content: 'ギフトラッピングサービスを承っております（有料: 330円/個）。ラッピングは注文画面の「ギフトオプション」よりお選びいただけます。メッセージカードの同梱も可能です（50文字以内）。のし対応（御祝、御歳暮、御中元等）も承ります（別途110円）。', category: '商品情報', status: '公開', views: 654, helpful_count: 132, created_at: '2025-12-10T11:00:00+09:00', updated_at: '2026-01-25T09:00:00+09:00' },
  { id: 'ka-009', title: '注文のキャンセル・変更', content: '発送準備に入る前であれば、ご注文のキャンセル・変更が可能です。マイページの注文履歴から「キャンセルリクエスト」ボタンをクリックしてください。発送済みの場合は、商品到着後に返品手続きをお願いいたします。なお、コンビニ決済で入金済みの場合のキャンセルは、銀行口座への返金となります。', category: 'FAQ', status: '公開', views: 1654, helpful_count: 389, created_at: '2025-12-15T14:00:00+09:00', updated_at: '2026-02-15T10:00:00+09:00' },
  { id: 'ka-010', title: 'お手入れ方法（ウール製品）', content: 'ウール製品は基本的にドライクリーニングを推奨しております。手洗いの場合は、30度以下のぬるま湯で中性洗剤を使用し、押し洗いしてください。脱水は軽く押すだけにし、形を整えて平干ししてください。直射日光や高温の乾燥機は避けてください。毛玉ができた場合は、毛玉取り器で優しく除去してください。', category: '商品情報', status: '公開', views: 432, helpful_count: 98, created_at: '2026-01-05T10:00:00+09:00', updated_at: '2026-01-05T10:00:00+09:00' },
  { id: 'ka-011', title: '法人向けサービス', content: '法人・団体向けの一括購入を承っております。10点以上のご注文で10%OFFのボリュームディスカウントを適用いたします。請求書払い（月末締め翌月末払い）にも対応しております。法人アカウントの開設は、お問い合わせフォームまたはお電話（03-1234-5678）にてご依頼ください。', category: '商品情報', status: '下書き', views: 0, helpful_count: 0, created_at: '2026-02-01T09:00:00+09:00', updated_at: '2026-02-20T14:00:00+09:00' },
  { id: 'ka-012', title: '個人情報の取り扱いについて', content: '当社は、お客様の個人情報を「個人情報の保護に関する法律（個人情報保護法）」に基づき適切に管理いたします。収集した個人情報は、商品の発送、お問い合わせへの対応、サービス改善の目的にのみ使用いたします。お客様の同意なく第三者に提供することはございません。個人情報の開示・訂正・削除のご請求は、カスタマーサポートまでご連絡ください。', category: 'FAQ', status: '公開', views: 321, helpful_count: 45, created_at: '2026-02-10T09:00:00+09:00', updated_at: '2026-02-10T09:00:00+09:00' },
  { id: 'ka-013', title: '季節セールのご案内（春セール2026）', content: '春のスペシャルセールを3月1日〜3月31日まで開催いたします。対象商品が最大50%OFFとなります。クーポンコード「SPRING2026」をご入力ください。セール対象商品は一部返品不可となりますので、サイズ・カラーをご確認の上ご注文ください。', category: '商品情報', status: '下書き', views: 0, helpful_count: 0, created_at: '2026-02-20T09:00:00+09:00', updated_at: '2026-02-25T11:00:00+09:00' },
];

// ===== INTEGRATIONS (5 records) =====
export const integrations: Integration[] = [
  { id: 'int-001', name: 'Shopify Japan', type: 'ECプラットフォーム', status: '接続済み', description: 'Shopify Japan ECプラットフォームとの連携。注文情報、商品在庫、顧客データの同期を行います。', last_synced: '2026-02-27T08:00:00+09:00', api_key_configured: true },
  { id: 'int-002', name: 'Zendesk', type: 'ヘルプデスク', status: '接続済み', description: 'Zendeskヘルプデスクとのチケット同期。既存のZendeskチケットを自動インポートし、AIエージェントが処理します。', last_synced: '2026-02-27T07:30:00+09:00', api_key_configured: true },
  { id: 'int-003', name: 'LINE Messaging API', type: 'メッセージング', status: '接続済み', description: 'LINE公式アカウント経由の顧客メッセージをチケットとして自動取り込みます。AIエージェントがLINE上で直接応答します。', last_synced: '2026-02-27T08:15:00+09:00', api_key_configured: true },
  { id: 'int-004', name: 'ヤマト運輸API', type: '物流', status: '未接続', description: 'ヤマト運輸の配送追跡APIとの連携。リアルタイムの配送ステータス取得、配達日時変更を自動化します。', last_synced: null, api_key_configured: false },
  { id: 'int-005', name: 'GMO Payment Gateway', type: '決済', status: 'エラー', description: 'GMOペイメントゲートウェイとの決済連携。返金処理の自動実行、決済ステータスの照会を行います。', last_synced: '2026-02-25T12:00:00+09:00', api_key_configured: true },
];

// ===== MESSAGES (30+ records, across 3 conversation threads) =====
export const messages: Message[] = [
  // Thread for TK-001 (返品リクエスト - resolved)
  { id: 'msg-001', ticket_id: 'TK-001', sender_type: 'customer', sender_name: '田中太郎', content: '先日購入したワンピース（注文番号: ORD-2026-1234）ですが、Mサイズを注文したのにLサイズが届きました。交換をお願いしたいです。', created_at: '2026-01-15T09:00:00+09:00' },
  { id: 'msg-002', ticket_id: 'TK-001', sender_type: 'ai', sender_name: '返品スペシャリスト', content: '田中様、お問い合わせいただきありがとうございます。ご注文番号ORD-2026-1234を確認いたしました。大変申し訳ございませんが、商品のサイズに誤りがあったとのこと、ご不便をおかけしております。', keigo_level: '尊敬語', created_at: '2026-01-15T09:01:00+09:00' },
  { id: 'msg-003', ticket_id: 'TK-001', sender_type: 'ai', sender_name: '返品スペシャリスト', content: 'Mサイズのワンピースの在庫を確認いたしましたところ、在庫がございます。つきましては、以下の手順で交換対応をさせていただきます。\n\n1. 着払い伝票をメールにてお送りいたします\n2. 現在の商品をご返送ください\n3. 返品確認後、正しいMサイズの商品を発送いたします\n\nよろしいでしょうか。', keigo_level: '尊敬語', created_at: '2026-01-15T09:02:00+09:00' },
  { id: 'msg-004', ticket_id: 'TK-001', sender_type: 'customer', sender_name: '田中太郎', content: 'はい、その手順で進めてください。着払い伝票はいつ届きますか？', created_at: '2026-01-15T09:15:00+09:00' },
  { id: 'msg-005', ticket_id: 'TK-001', sender_type: 'ai', sender_name: '返品スペシャリスト', content: '着払い伝票は本日中にメールにてお送りいたします。伝票到着後、最寄りのヤマト運輸取扱店またはコンビニエンスストアからご返送いただけます。返送品の到着を確認次第、交換商品を即日発送いたします。配送状況は追ってご連絡いたします。', keigo_level: '尊敬語', created_at: '2026-01-15T09:16:00+09:00' },
  { id: 'msg-006', ticket_id: 'TK-001', sender_type: 'customer', sender_name: '田中太郎', content: 'ありがとうございます。対応が早くて助かります。', created_at: '2026-01-15T09:30:00+09:00' },

  // Thread for TK-002 (配送状況の確認 - AI対応中)
  { id: 'msg-007', ticket_id: 'TK-002', sender_type: 'customer', sender_name: '佐藤花子', content: '注文番号ORD-2026-1456の商品がまだ届きません。追跡番号を教えてください。もう5日経っているので心配です。', created_at: '2026-01-20T14:30:00+09:00' },
  { id: 'msg-008', ticket_id: 'TK-002', sender_type: 'ai', sender_name: '配送トラッカー', content: '佐藤様、ご連絡いただきありがとうございます。ご注文番号ORD-2026-1456の配送状況を確認いたします。少々お待ちくださいませ。', keigo_level: '丁寧語', created_at: '2026-01-20T14:31:00+09:00' },
  { id: 'msg-009', ticket_id: 'TK-002', sender_type: 'ai', sender_name: '配送トラッカー', content: '確認いたしました。追跡番号は YMT-1234567890 でございます。現在、ヤマト運輸の配送センターで保管中のステータスとなっております。通常より配送に時間がかかっているようです。配送会社に確認を依頼しておりますので、進展がありましたらすぐにご報告いたします。', keigo_level: '丁寧語', created_at: '2026-01-20T14:33:00+09:00' },
  { id: 'msg-010', ticket_id: 'TK-002', sender_type: 'customer', sender_name: '佐藤花子', content: '分かりました。急いでいるので、なるべく早く届けてほしいです。', created_at: '2026-01-20T14:45:00+09:00' },

  // Thread for TK-005 (エスカレーション)
  { id: 'msg-011', ticket_id: 'TK-005', sender_type: 'customer', sender_name: '伊藤健太', content: 'ネイビーのトートバッグを注文しましたが、ブラックが届きました。写真を添付します。', created_at: '2026-02-05T11:30:00+09:00' },
  { id: 'msg-012', ticket_id: 'TK-005', sender_type: 'ai', sender_name: '返品スペシャリスト', content: '伊藤様、大変申し訳ございません。ご注文と異なる色の商品が届いてしまい、ご迷惑をおかけしております。添付写真を確認いたしました。', keigo_level: '尊敬語', created_at: '2026-02-05T11:31:00+09:00' },
  { id: 'msg-013', ticket_id: 'TK-005', sender_type: 'ai', sender_name: '返品スペシャリスト', content: 'ネイビーのトートバッグの在庫を確認いたしましたが、現在在庫切れとなっております。次回入荷は2月下旬の予定です。つきましては、以下のいずれかの対応をご選択いただけますでしょうか。\n\n1. 入荷待ち（2月下旬予定）で交換\n2. 全額返金\n3. 別色（グレー、キャメル）への交換\n\nなお、この件は担当者にエスカレーションし、優先対応させていただきます。', keigo_level: '尊敬語', created_at: '2026-02-05T11:33:00+09:00' },
  { id: 'msg-014', ticket_id: 'TK-005', sender_type: 'customer', sender_name: '伊藤健太', content: 'ネイビーが欲しいので入荷を待ちたいですが、それまでこのブラックのバッグも使えますか？', created_at: '2026-02-05T12:00:00+09:00' },
  { id: 'msg-015', ticket_id: 'TK-005', sender_type: 'human', sender_name: '鈴木サポート担当', content: '伊藤様、エスカレーション担当の鈴木でございます。ブラックのバッグはそのままお手元に置いていただき、ネイビーが入荷次第、追加でお届けいたします。ブラックのバッグの返送は不要でございます。ご不便をおかけしたお詫びとして、このような対応とさせていただきます。', created_at: '2026-02-05T14:00:00+09:00' },

  // Thread for TK-004 (注文キャンセル - resolved)
  { id: 'msg-016', ticket_id: 'TK-004', sender_type: 'customer', sender_name: '高橋美咲', content: '本日注文した商品（ORD-2026-1789）をキャンセルしたいです。2点注文してしまいました。', created_at: '2026-02-03T16:00:00+09:00' },
  { id: 'msg-017', ticket_id: 'TK-004', sender_type: 'ai', sender_name: '汎用サポートエージェント', content: '高橋様、お問い合わせいただきありがとうございます。ご注文番号ORD-2026-1789のキャンセルリクエストを承りました。発送状況を確認いたします。', keigo_level: '丁寧語', created_at: '2026-02-03T16:01:00+09:00' },
  { id: 'msg-018', ticket_id: 'TK-004', sender_type: 'ai', sender_name: '汎用サポートエージェント', content: 'ご注文はまだ発送処理前でございました。キャンセル処理を完了いたしました。クレジットカードへの返金は3-5営業日以内に反映されます。\n\nキャンセル完了: ORD-2026-1789\n返金額: ¥4,500\n返金方法: クレジットカード\n\n他にお手伝いできることがございましたら、お気軽にお申し付けください。', keigo_level: '丁寧語', created_at: '2026-02-03T16:03:00+09:00' },
  { id: 'msg-019', ticket_id: 'TK-004', sender_type: 'customer', sender_name: '高橋美咲', content: '迅速な対応ありがとうございます！助かりました。', created_at: '2026-02-03T16:10:00+09:00' },

  // Thread for TK-009 (注文変更 - AI対応中)
  { id: 'msg-020', ticket_id: 'TK-009', sender_type: 'customer', sender_name: '小林裕子', content: '注文番号ORD-2026-2100のTシャツの色をホワイトからブラックに変更したいです。サイズはLのままで。', created_at: '2026-02-10T09:30:00+09:00' },
  { id: 'msg-021', ticket_id: 'TK-009', sender_type: 'ai', sender_name: '汎用サポートエージェント', content: '小林様、お問い合わせいただきありがとうございます。ご注文番号ORD-2026-2100のTシャツの色変更について承りました。ブラック・Lサイズの在庫を確認いたします。', keigo_level: '丁寧語', created_at: '2026-02-10T09:31:00+09:00' },

  // Thread for TK-010 (破損商品 - エスカレーション)
  { id: 'msg-022', ticket_id: 'TK-010', sender_type: 'customer', sender_name: '加藤翔', content: '今日届いたマグカップが割れていました。梱包が不十分だったようです。写真を添付します。', created_at: '2026-02-12T17:00:00+09:00' },
  { id: 'msg-023', ticket_id: 'TK-010', sender_type: 'ai', sender_name: '返品スペシャリスト', content: '加藤様、大変申し訳ございません。商品が破損した状態で届いてしまい、誠に申し訳ございません。写真を確認いたしました。配送中の破損と判断いたします。', keigo_level: '尊敬語', created_at: '2026-02-12T17:01:00+09:00' },
  { id: 'msg-024', ticket_id: 'TK-010', sender_type: 'ai', sender_name: '返品スペシャリスト', content: '代替品を本日中に発送手配いたします。破損した商品は破棄していただいて構いません。なお、この件は品質管理チームにもエスカレーションし、梱包の改善を検討いたします。追加のお詫びとして、500円分のクーポンを発行いたしました。', keigo_level: '尊敬語', created_at: '2026-02-12T17:05:00+09:00' },
  { id: 'msg-025', ticket_id: 'TK-010', sender_type: 'customer', sender_name: '加藤翔', content: 'ありがとうございます。クーポンもいただけるとのこと、丁寧な対応に感謝します。', created_at: '2026-02-12T17:20:00+09:00' },

  // Thread for TK-007 (商品質問 - resolved)
  { id: 'msg-026', ticket_id: 'TK-007', sender_type: 'customer', sender_name: '山本大輔', content: 'ウールコート（CT-WL-M）は手洗いできますか？縮みやすいですか？', created_at: '2026-02-07T13:00:00+09:00' },
  { id: 'msg-027', ticket_id: 'TK-007', sender_type: 'ai', sender_name: '汎用サポートエージェント', content: '山本様、お問い合わせいただきありがとうございます。ウールコート（CT-WL-M）のお手入れ方法についてご案内いたします。\n\n基本的にはドライクリーニングを推奨しておりますが、手洗いも可能です。手洗いの場合は以下の点にご注意ください。\n\n・30度以下のぬるま湯を使用\n・中性洗剤で押し洗い\n・脱水は軽く押すだけ\n・形を整えて平干し\n\n適切にお手入れいただければ縮みは最小限です。詳しくはナレッジベースの「お手入れ方法（ウール製品）」もご参照ください。', keigo_level: '丁寧語', created_at: '2026-02-07T13:02:00+09:00' },
  { id: 'msg-028', ticket_id: 'TK-007', sender_type: 'customer', sender_name: '山本大輔', content: '詳しい説明ありがとうございます。安心して購入できます。', created_at: '2026-02-07T13:10:00+09:00' },

  // Additional messages for TK-015
  { id: 'msg-029', ticket_id: 'TK-015', sender_type: 'customer', sender_name: '松本隆', content: 'ポロシャツ10枚のまとめ買い割引はありますか？法人購入を検討しています。', created_at: '2026-02-20T10:30:00+09:00' },
  { id: 'msg-030', ticket_id: 'TK-015', sender_type: 'ai', sender_name: '汎用サポートエージェント', content: '松本様、お問い合わせいただきありがとうございます。法人向けの一括購入について確認いたします。10点以上のご注文で10%OFFのボリュームディスカウントを適用可能でございます。法人アカウントの開設もご案内できます。', keigo_level: '丁寧語', created_at: '2026-02-20T10:32:00+09:00' },
  { id: 'msg-031', ticket_id: 'TK-015', sender_type: 'customer', sender_name: '松本隆', content: '10%OFFは嬉しいです。請求書払いは可能ですか？', created_at: '2026-02-20T10:45:00+09:00' },
  { id: 'msg-032', ticket_id: 'TK-015', sender_type: 'ai', sender_name: '汎用サポートエージェント', content: 'はい、法人アカウントをお持ちの場合、請求書払い（月末締め翌月末払い）に対応しております。法人アカウントの開設手続きをご案内いたしましょうか。', keigo_level: '丁寧語', created_at: '2026-02-20T10:46:00+09:00' },
];

// ===== ANALYTICS SNAPSHOTS (90 days) =====
function generateAnalyticsSnapshots(): AnalyticsSnapshot[] {
  const snapshots: AnalyticsSnapshot[] = [];
  const startDate = new Date('2025-12-01T00:00:00+09:00');

  for (let i = 0; i < 90; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];

    // Generate realistic trending data
    const baseAutomation = 75 + (i / 90) * 15; // 75% -> 90% upward trend
    const automationRate = Math.min(95, baseAutomation + (Math.random() * 6 - 3));
    const totalTickets = Math.floor(25 + Math.random() * 20 + (i > 60 ? 10 : 0)); // slight increase over time
    const autoResolved = Math.floor(totalTickets * (automationRate / 100));
    const escalated = Math.floor((totalTickets - autoResolved) * 0.3);
    const manualResolved = totalTickets - autoResolved - escalated;
    const avgResponseTime = Math.max(8, 45 - (i / 90) * 30 + (Math.random() * 10 - 5)); // decreasing trend
    const csatAvg = Math.min(5, 3.8 + (i / 90) * 0.8 + (Math.random() * 0.4 - 0.2)); // 3.8 -> 4.6 upward
    const costSaved = Math.floor(autoResolved * 850 + Math.random() * 5000); // ~850 JPY per auto-resolved ticket

    snapshots.push({
      id: `snap-${String(i + 1).padStart(3, '0')}`,
      date: dateStr,
      total_tickets: totalTickets,
      auto_resolved: autoResolved,
      manual_resolved: manualResolved,
      escalated,
      avg_response_time_sec: Math.round(avgResponseTime * 10) / 10,
      csat_avg: Math.round(csatAvg * 100) / 100,
      cost_saved_jpy: costSaved,
      automation_rate: Math.round(automationRate * 10) / 10,
    });
  }

  return snapshots;
}

export const analyticsSnapshots: AnalyticsSnapshot[] = generateAnalyticsSnapshots();
