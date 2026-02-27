// =============================================================
// Minimal AI MVP - Type Definitions
// All types for the AI-native customer support platform
// =============================================================

export type TicketStatus = '新規' | 'AI対応中' | 'エスカレーション' | '人間対応中' | '解決済み' | 'クローズ';
export type TicketCategory = '返品' | '配送' | '注文変更' | '商品問い合わせ' | '支払い' | 'キャンセル' | 'その他';
export type TicketPriority = '低' | '中' | '高' | '緊急';
export type AgentStatus = '稼働中' | 'トレーニング中' | '停止';
export type TrainingStatus = '適用済み' | '保留' | '却下';
export type ArticleStatus = '公開' | '下書き';
export type IntegrationType = 'ECプラットフォーム' | 'ヘルプデスク' | 'メッセージング' | '物流' | '決済';
export type IntegrationStatus = '接続済み' | '未接続' | 'エラー';
export type SenderType = 'customer' | 'ai' | 'human';

export interface Ticket {
  id: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  customer_id: string;
  agent_id: string | null;
  csat_score: number | null;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  company: string | null;
  phone: string;
  total_tickets: number;
  avg_csat: number;
  created_at: string;
}

export interface AIAgent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  automation_rate: number;
  csat_score: number;
  total_resolved: number;
  category_scope: TicketCategory[];
  keigo_level: string;
  created_at: string;
}

export interface TrainingSession {
  id: string;
  agent_id: string;
  user_input: string;
  ai_response: string;
  status: TrainingStatus;
  trainer_name: string;
  created_at: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  content: string;
  category: string;
  status: ArticleStatus;
  views: number;
  helpful_count: number;
  created_at: string;
  updated_at: string;
}

export interface Integration {
  id: string;
  name: string;
  type: IntegrationType;
  status: IntegrationStatus;
  description: string;
  last_synced: string | null;
  api_key_configured: boolean;
}

export interface Message {
  id: string;
  ticket_id: string;
  sender_type: SenderType;
  sender_name: string;
  content: string;
  keigo_level?: string;
  created_at: string;
}

export interface AnalyticsSnapshot {
  id: string;
  date: string;
  total_tickets: number;
  auto_resolved: number;
  manual_resolved: number;
  escalated: number;
  avg_response_time_sec: number;
  csat_avg: number;
  cost_saved_jpy: number;
  automation_rate: number;
}

// API response types
export interface ApiListResponse<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    per_page: number;
    total_pages: number;
  };
}

export interface ApiSingleResponse<T> {
  data: T;
}

export interface ApiErrorResponse {
  error: {
    code: string;
    message: string;
  };
}

// Dashboard types
export interface DashboardKPIs {
  automation_rate: number;
  automation_rate_change: number;
  csat_score: number;
  csat_score_change: number;
  avg_response_time_sec: number;
  avg_response_time_change: number;
  cost_saved_jpy: number;
  cost_saved_change: number;
}

export interface TicketStats {
  total: number;
  by_status: Record<TicketStatus, number>;
  by_category: Record<TicketCategory, number>;
  by_priority: Record<TicketPriority, number>;
  avg_response_time_sec: number;
  automation_rate: number;
}
