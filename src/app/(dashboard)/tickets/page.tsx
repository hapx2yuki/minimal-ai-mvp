"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Search, Plus, AlertCircle, Ticket as TicketIcon } from "lucide-react";
import { toast } from "sonner";
import type { Ticket } from "@/lib/types";

const statusColors: Record<string, string> = {
  "新規": "bg-blue-100 text-blue-800",
  "AI対応中": "bg-yellow-100 text-yellow-800",
  "エスカレーション": "bg-red-100 text-red-800",
  "人間対応中": "bg-purple-100 text-purple-800",
  "解決済み": "bg-green-100 text-green-800",
  "クローズ": "bg-gray-100 text-gray-800",
};

const priorityColors: Record<string, string> = {
  "低": "bg-gray-100 text-gray-700",
  "中": "bg-blue-100 text-blue-700",
  "高": "bg-orange-100 text-orange-700",
  "緊急": "bg-red-100 text-red-700",
};

export default function TicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("全て");
  const [categoryFilter, setCategoryFilter] = useState("全て");
  const [sortBy, setSortBy] = useState("created_at");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [meta, setMeta] = useState({ total: 0, page: 1, per_page: 10, total_pages: 1 });

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        per_page: String(perPage),
        sort_by: sortBy,
        order: "desc",
      });
      if (search) params.set("q", search);
      if (statusFilter !== "全て") params.set("status", statusFilter);
      if (categoryFilter !== "全て") params.set("category", categoryFilter);

      const res = await fetch(`/api/tickets?${params}`);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setTickets(data.data);
      setMeta(data.meta);
    } catch {
      setError("チケットの取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, [page, perPage, search, statusFilter, categoryFilter, sortBy]);

  useEffect(() => { fetchTickets(); }, [fetchTickets]);

  useEffect(() => { setPage(1); }, [search, statusFilter, categoryFilter, perPage]);

  const handleCreateDemo = async () => {
    try {
      const res = await fetch("/api/tickets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: "新しいお問い合わせ",
          description: "デモ用のチケットです。",
          status: "新規",
          priority: "中",
          category: "その他",
          customer_id: "cust-001",
        }),
      });
      if (res.ok) {
        toast.success("チケットを作成しました");
        fetchTickets();
      }
    } catch {
      toast.error("チケットの作成に失敗しました");
    }
  };

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>エラーが発生しました</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <Button variant="outline" size="sm" className="mt-2" onClick={fetchTickets}>再読み込み</Button>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">チケット一覧</h1>
        <Button onClick={handleCreateDemo}>
          <Plus className="mr-2 h-4 w-4" />
          新規作成
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="チケットID、顧客名、件名で検索..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="ステータス" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="全て">全てのステータス</SelectItem>
            <SelectItem value="新規">新規</SelectItem>
            <SelectItem value="AI対応中">AI対応中</SelectItem>
            <SelectItem value="エスカレーション">エスカレーション</SelectItem>
            <SelectItem value="人間対応中">人間対応中</SelectItem>
            <SelectItem value="解決済み">解決済み</SelectItem>
            <SelectItem value="クローズ">クローズ</SelectItem>
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="カテゴリ" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="全て">全てのカテゴリ</SelectItem>
            <SelectItem value="返品">返品</SelectItem>
            <SelectItem value="配送">配送</SelectItem>
            <SelectItem value="注文変更">注文変更</SelectItem>
            <SelectItem value="商品問い合わせ">商品問い合わせ</SelectItem>
            <SelectItem value="支払い">支払い</SelectItem>
            <SelectItem value="キャンセル">キャンセル</SelectItem>
            <SelectItem value="その他">その他</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-32"><SelectValue placeholder="並び替え" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="created_at">作成日</SelectItem>
            <SelectItem value="priority">優先度</SelectItem>
            <SelectItem value="updated_at">更新日</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Count + Per Page */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>全 {meta.total} 件中 {(meta.page - 1) * meta.per_page + 1}-{Math.min(meta.page * meta.per_page, meta.total)} 件を表示</span>
        <Select value={String(perPage)} onValueChange={(v) => setPerPage(Number(v))}>
          <SelectTrigger className="w-24"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="10">10件</SelectItem>
            <SelectItem value="20">20件</SelectItem>
            <SelectItem value="50">50件</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-10 w-16" />
              <Skeleton className="h-10 flex-1" />
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-20" />
              <Skeleton className="h-10 w-20" />
            </div>
          ))}
        </div>
      ) : tickets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <TicketIcon className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">まだチケットがありません</h3>
          <p className="text-muted-foreground mt-1 max-w-sm">最初のチケットを作成して始めましょう。</p>
          <Button className="mt-4" onClick={handleCreateDemo}>
            <Plus className="mr-2 h-4 w-4" />
            新規作成
          </Button>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-24">ID</TableHead>
              <TableHead>件名</TableHead>
              <TableHead className="w-28">カテゴリ</TableHead>
              <TableHead className="w-28">ステータス</TableHead>
              <TableHead className="w-20">優先度</TableHead>
              <TableHead className="w-32">作成日</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket.id} className="cursor-pointer hover:bg-muted/50">
                <TableCell className="font-mono text-xs">
                  <Link href={`/tickets/${ticket.id}`} className="hover:underline">{ticket.id}</Link>
                </TableCell>
                <TableCell>
                  <Link href={`/tickets/${ticket.id}`} className="hover:underline font-medium">{ticket.subject}</Link>
                </TableCell>
                <TableCell><Badge variant="outline">{ticket.category}</Badge></TableCell>
                <TableCell><Badge className={statusColors[ticket.status] || ""}>{ticket.status}</Badge></TableCell>
                <TableCell><Badge className={priorityColors[ticket.priority] || ""}>{ticket.priority}</Badge></TableCell>
                <TableCell className="text-xs text-muted-foreground">{new Date(ticket.created_at).toLocaleDateString("ja-JP")}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {/* Pagination */}
      {meta.total_pages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setPage(Math.max(1, page - 1)); }} />
            </PaginationItem>
            {Array.from({ length: meta.total_pages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink href="#" isActive={p === page} onClick={(e) => { e.preventDefault(); setPage(p); }}>{p}</PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext href="#" onClick={(e) => { e.preventDefault(); setPage(Math.min(meta.total_pages, page + 1)); }} />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
