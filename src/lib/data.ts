// =============================================================
// Minimal AI MVP - Data Access Layer
// In-memory CRUD operations with search, filter, sort, pagination
// =============================================================

import {
  Ticket, Customer, AIAgent, TrainingSession,
  KnowledgeArticle, Integration, Message, AnalyticsSnapshot,
  TicketStatus, TicketCategory, TicketPriority,
  DashboardKPIs, TicketStats,
} from './types';
import {
  tickets as seedTickets,
  customers as seedCustomers,
  aiAgents as seedAgents,
  trainingSessions as seedTrainingSessions,
  knowledgeArticles as seedArticles,
  integrations as seedIntegrations,
  messages as seedMessages,
  analyticsSnapshots as seedSnapshots,
} from './seed-data';

// In-memory data stores (mutable copies)
let ticketsStore = [...seedTickets];
let customersStore = [...seedCustomers];
let agentsStore = [...seedAgents];
let trainingStore = [...seedTrainingSessions];
let articlesStore = [...seedArticles];
let integrationsStore = [...seedIntegrations];
let messagesStore = [...seedMessages];
const snapshotsStore = [...seedSnapshots];

// ===== Helper functions =====
interface ListParams {
  page?: number;
  per_page?: number;
  q?: string;
  sort_by?: string;
  order?: 'asc' | 'desc';
  status?: string;
  category?: string;
  priority?: string;
}

interface ListResult<T> {
  data: T[];
  meta: {
    total: number;
    page: number;
    per_page: number;
    total_pages: number;
  };
}

function applyPagination<T>(items: T[], page: number, perPage: number): { data: T[]; total: number } {
  const total = items.length;
  const start = (page - 1) * perPage;
  const data = items.slice(start, start + perPage);
  return { data, total };
}

function sortItems<T>(items: T[], sortBy: string, order: 'asc' | 'desc'): T[] {
  return [...items].sort((a, b) => {
    const aVal = (a as Record<string, unknown>)[sortBy];
    const bVal = (b as Record<string, unknown>)[sortBy];
    if (aVal === null || aVal === undefined) return 1;
    if (bVal === null || bVal === undefined) return -1;
    let cmp = 0;
    if (typeof aVal === 'string' && typeof bVal === 'string') {
      cmp = aVal.localeCompare(bVal, 'ja');
    } else if (typeof aVal === 'number' && typeof bVal === 'number') {
      cmp = aVal - bVal;
    } else {
      cmp = String(aVal).localeCompare(String(bVal));
    }
    return order === 'desc' ? -cmp : cmp;
  });
}

// ===== TICKETS =====
export function getTickets(params: ListParams): ListResult<Ticket> {
  let result = [...ticketsStore];

  // Search
  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter(t =>
      t.subject.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q) ||
      t.id.toLowerCase().includes(q) ||
      getCustomer(t.customer_id)?.name.toLowerCase().includes(q)
    );
  }

  // Filter by status
  if (params.status && params.status !== '全て') {
    result = result.filter(t => t.status === params.status);
  }

  // Filter by category
  if (params.category && params.category !== '全て') {
    result = result.filter(t => t.category === params.category);
  }

  // Filter by priority
  if (params.priority && params.priority !== '全て') {
    result = result.filter(t => t.priority === params.priority);
  }

  // Sort
  const sortBy = params.sort_by || 'created_at';
  const order = params.order || 'desc';
  result = sortItems(result, sortBy, order);

  // Paginate
  const page = Math.max(1, params.page || 1);
  const perPage = Math.min(100, Math.max(1, params.per_page || 10));
  const { data, total } = applyPagination(result, page, perPage);

  return {
    data,
    meta: {
      total,
      page,
      per_page: perPage,
      total_pages: Math.ceil(total / perPage),
    },
  };
}

export function getTicket(id: string): Ticket | undefined {
  return ticketsStore.find(t => t.id === id);
}

export function createTicket(ticket: Omit<Ticket, 'id' | 'created_at' | 'updated_at'>): Ticket {
  const now = new Date().toISOString();
  const newTicket: Ticket = {
    ...ticket,
    id: `TK-${String(ticketsStore.length + 1).padStart(3, '0')}`,
    created_at: now,
    updated_at: now,
  };
  ticketsStore.push(newTicket);
  return newTicket;
}

export function updateTicket(id: string, updates: Partial<Ticket>): Ticket | undefined {
  const idx = ticketsStore.findIndex(t => t.id === id);
  if (idx === -1) return undefined;
  ticketsStore[idx] = { ...ticketsStore[idx], ...updates, updated_at: new Date().toISOString() };
  return ticketsStore[idx];
}

export function deleteTicket(id: string): boolean {
  const len = ticketsStore.length;
  ticketsStore = ticketsStore.filter(t => t.id !== id);
  return ticketsStore.length < len;
}

export function getTicketStats(): TicketStats {
  const byStatus = {} as Record<TicketStatus, number>;
  const byCategory = {} as Record<TicketCategory, number>;
  const byPriority = {} as Record<TicketPriority, number>;

  const statuses: TicketStatus[] = ['新規', 'AI対応中', 'エスカレーション', '人間対応中', '解決済み', 'クローズ'];
  const categories: TicketCategory[] = ['返品', '配送', '注文変更', '商品問い合わせ', '支払い', 'キャンセル', 'その他'];
  const priorities: TicketPriority[] = ['低', '中', '高', '緊急'];

  statuses.forEach(s => { byStatus[s] = 0; });
  categories.forEach(c => { byCategory[c] = 0; });
  priorities.forEach(p => { byPriority[p] = 0; });

  ticketsStore.forEach(t => {
    byStatus[t.status]++;
    byCategory[t.category]++;
    byPriority[t.priority]++;
  });

  const resolved = ticketsStore.filter(t => t.status === '解決済み' || t.status === 'クローズ');
  const autoResolved = resolved.filter(t => t.agent_id !== null);

  return {
    total: ticketsStore.length,
    by_status: byStatus,
    by_category: byCategory,
    by_priority: byPriority,
    avg_response_time_sec: 23.5,
    automation_rate: resolved.length > 0 ? Math.round((autoResolved.length / resolved.length) * 1000) / 10 : 0,
  };
}

// ===== CUSTOMERS =====
export function getCustomers(params: ListParams): ListResult<Customer> {
  let result = [...customersStore];

  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter(c =>
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      (c.company && c.company.toLowerCase().includes(q))
    );
  }

  const sortBy = params.sort_by || 'created_at';
  const order = params.order || 'desc';
  result = sortItems(result, sortBy, order);

  const page = Math.max(1, params.page || 1);
  const perPage = Math.min(100, Math.max(1, params.per_page || 10));
  const { data, total } = applyPagination(result, page, perPage);

  return {
    data,
    meta: { total, page, per_page: perPage, total_pages: Math.ceil(total / perPage) },
  };
}

export function getCustomer(id: string): Customer | undefined {
  return customersStore.find(c => c.id === id);
}

export function createCustomer(customer: Omit<Customer, 'id' | 'created_at'>): Customer {
  const newCustomer: Customer = {
    ...customer,
    id: `cust-${String(customersStore.length + 1).padStart(3, '0')}`,
    created_at: new Date().toISOString(),
  };
  customersStore.push(newCustomer);
  return newCustomer;
}

export function updateCustomer(id: string, updates: Partial<Customer>): Customer | undefined {
  const idx = customersStore.findIndex(c => c.id === id);
  if (idx === -1) return undefined;
  customersStore[idx] = { ...customersStore[idx], ...updates };
  return customersStore[idx];
}

// ===== AI AGENTS =====
export function getAgents(params: ListParams): ListResult<AIAgent> {
  let result = [...agentsStore];

  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter(a =>
      a.name.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q)
    );
  }

  if (params.status && params.status !== '全て') {
    result = result.filter(a => a.status === params.status);
  }

  const sortBy = params.sort_by || 'created_at';
  const order = params.order || 'desc';
  result = sortItems(result, sortBy, order);

  const page = Math.max(1, params.page || 1);
  const perPage = Math.min(100, Math.max(1, params.per_page || 10));
  const { data, total } = applyPagination(result, page, perPage);

  return {
    data,
    meta: { total, page, per_page: perPage, total_pages: Math.ceil(total / perPage) },
  };
}

export function getAgent(id: string): AIAgent | undefined {
  return agentsStore.find(a => a.id === id);
}

export function createAgent(agent: Omit<AIAgent, 'id' | 'created_at'>): AIAgent {
  const newAgent: AIAgent = {
    ...agent,
    id: `agent-${String(agentsStore.length + 1).padStart(3, '0')}`,
    created_at: new Date().toISOString(),
  };
  agentsStore.push(newAgent);
  return newAgent;
}

export function updateAgent(id: string, updates: Partial<AIAgent>): AIAgent | undefined {
  const idx = agentsStore.findIndex(a => a.id === id);
  if (idx === -1) return undefined;
  agentsStore[idx] = { ...agentsStore[idx], ...updates };
  return agentsStore[idx];
}

// ===== TRAINING SESSIONS =====
export function getTrainingSessions(params: ListParams & { agent_id?: string }): ListResult<TrainingSession> {
  let result = [...trainingStore];

  if (params.agent_id) {
    result = result.filter(t => t.agent_id === params.agent_id);
  }

  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter(t =>
      t.user_input.toLowerCase().includes(q) ||
      t.ai_response.toLowerCase().includes(q)
    );
  }

  if (params.status && params.status !== '全て') {
    result = result.filter(t => t.status === params.status);
  }

  const sortBy = params.sort_by || 'created_at';
  const order = params.order || 'desc';
  result = sortItems(result, sortBy, order);

  const page = Math.max(1, params.page || 1);
  const perPage = Math.min(100, Math.max(1, params.per_page || 10));
  const { data, total } = applyPagination(result, page, perPage);

  return {
    data,
    meta: { total, page, per_page: perPage, total_pages: Math.ceil(total / perPage) },
  };
}

export function createTrainingSession(session: Omit<TrainingSession, 'id' | 'created_at'>): TrainingSession {
  const newSession: TrainingSession = {
    ...session,
    id: `ts-${String(trainingStore.length + 1).padStart(3, '0')}`,
    created_at: new Date().toISOString(),
  };
  trainingStore.push(newSession);
  return newSession;
}

// ===== KNOWLEDGE ARTICLES =====
export function getArticles(params: ListParams): ListResult<KnowledgeArticle> {
  let result = [...articlesStore];

  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.content.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  }

  if (params.status && params.status !== '全て') {
    result = result.filter(a => a.status === params.status);
  }

  if (params.category && params.category !== '全て') {
    result = result.filter(a => a.category === params.category);
  }

  const sortBy = params.sort_by || 'created_at';
  const order = params.order || 'desc';
  result = sortItems(result, sortBy, order);

  const page = Math.max(1, params.page || 1);
  const perPage = Math.min(100, Math.max(1, params.per_page || 10));
  const { data, total } = applyPagination(result, page, perPage);

  return {
    data,
    meta: { total, page, per_page: perPage, total_pages: Math.ceil(total / perPage) },
  };
}

export function getArticle(id: string): KnowledgeArticle | undefined {
  return articlesStore.find(a => a.id === id);
}

export function createArticle(article: Omit<KnowledgeArticle, 'id' | 'created_at' | 'updated_at' | 'views' | 'helpful_count'>): KnowledgeArticle {
  const now = new Date().toISOString();
  const newArticle: KnowledgeArticle = {
    ...article,
    id: `ka-${String(articlesStore.length + 1).padStart(3, '0')}`,
    views: 0,
    helpful_count: 0,
    created_at: now,
    updated_at: now,
  };
  articlesStore.push(newArticle);
  return newArticle;
}

export function updateArticle(id: string, updates: Partial<KnowledgeArticle>): KnowledgeArticle | undefined {
  const idx = articlesStore.findIndex(a => a.id === id);
  if (idx === -1) return undefined;
  articlesStore[idx] = { ...articlesStore[idx], ...updates, updated_at: new Date().toISOString() };
  return articlesStore[idx];
}

export function deleteArticle(id: string): boolean {
  const len = articlesStore.length;
  articlesStore = articlesStore.filter(a => a.id !== id);
  return articlesStore.length < len;
}

// ===== INTEGRATIONS =====
export function getIntegrations(): Integration[] {
  return [...integrationsStore];
}

export function getIntegration(id: string): Integration | undefined {
  return integrationsStore.find(i => i.id === id);
}

export function updateIntegration(id: string, updates: Partial<Integration>): Integration | undefined {
  const idx = integrationsStore.findIndex(i => i.id === id);
  if (idx === -1) return undefined;
  integrationsStore[idx] = { ...integrationsStore[idx], ...updates };
  return integrationsStore[idx];
}

// ===== MESSAGES =====
export function getMessages(ticketId: string): Message[] {
  return messagesStore
    .filter(m => m.ticket_id === ticketId)
    .sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
}

export function createMessage(message: Omit<Message, 'id' | 'created_at'>): Message {
  const newMessage: Message = {
    ...message,
    id: `msg-${String(messagesStore.length + 1).padStart(3, '0')}`,
    created_at: new Date().toISOString(),
  };
  messagesStore.push(newMessage);
  return newMessage;
}

// ===== ANALYTICS =====
export function getAnalyticsSnapshots(days?: number): AnalyticsSnapshot[] {
  const sorted = [...snapshotsStore].sort((a, b) => a.date.localeCompare(b.date));
  if (days) {
    return sorted.slice(-days);
  }
  return sorted;
}

export function getDashboardKPIs(days: number = 30): DashboardKPIs {
  const recent = getAnalyticsSnapshots(days);
  const previous = getAnalyticsSnapshots(days * 2).slice(0, days);

  const avg = (arr: AnalyticsSnapshot[], field: keyof AnalyticsSnapshot) => {
    if (arr.length === 0) return 0;
    const sum = arr.reduce((acc, s) => acc + (s[field] as number), 0);
    return sum / arr.length;
  };

  const totalCost = (arr: AnalyticsSnapshot[]) =>
    arr.reduce((acc, s) => acc + s.cost_saved_jpy, 0);

  const recentAutomation = Math.round(avg(recent, 'automation_rate') * 10) / 10;
  const prevAutomation = Math.round(avg(previous, 'automation_rate') * 10) / 10;

  const recentCsat = Math.round(avg(recent, 'csat_avg') * 100) / 100;
  const prevCsat = Math.round(avg(previous, 'csat_avg') * 100) / 100;

  const recentResponse = Math.round(avg(recent, 'avg_response_time_sec') * 10) / 10;
  const prevResponse = Math.round(avg(previous, 'avg_response_time_sec') * 10) / 10;

  const recentCost = totalCost(recent);
  const prevCost = totalCost(previous);

  return {
    automation_rate: recentAutomation,
    automation_rate_change: Math.round((recentAutomation - prevAutomation) * 10) / 10,
    csat_score: recentCsat,
    csat_score_change: Math.round((recentCsat - prevCsat) * 100) / 100,
    avg_response_time_sec: recentResponse,
    avg_response_time_change: Math.round((recentResponse - prevResponse) * 10) / 10,
    cost_saved_jpy: recentCost,
    cost_saved_change: prevCost > 0 ? Math.round(((recentCost - prevCost) / prevCost) * 1000) / 10 : 0,
  };
}
