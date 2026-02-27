"use client";

import { useEffect, useState, useCallback } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Plus, AlertCircle, BookOpen, Eye, ThumbsUp, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { KnowledgeArticle } from "@/lib/types";

export default function KnowledgePage() {
  const [articles, setArticles] = useState<KnowledgeArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("全て");
  const [categoryFilter, setCategoryFilter] = useState("全て");
  const [sortBy, setSortBy] = useState("created_at");
  const [page, setPage] = useState(1);
  const [perPage] = useState(10);
  const [meta, setMeta] = useState({ total: 0, page: 1, per_page: 10, total_pages: 1 });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState("FAQ");
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null);

  const fetchArticles = useCallback(async () => {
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
      const res = await fetch(`/api/knowledge?${params}`);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setArticles(data.data);
      setMeta(data.meta);
    } catch {
      setError("記事の取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, [page, perPage, search, statusFilter, categoryFilter, sortBy]);

  useEffect(() => { fetchArticles(); }, [fetchArticles]);
  useEffect(() => { setPage(1); }, [search, statusFilter, categoryFilter]);

  const handleCreate = async () => {
    if (!newTitle.trim() || !newContent.trim()) {
      toast.error("タイトルと内容は必須です");
      return;
    }
    try {
      const res = await fetch("/api/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, content: newContent, category: newCategory, status: "下書き" }),
      });
      if (res.ok) {
        toast.success("記事を作成しました");
        setDialogOpen(false);
        setNewTitle("");
        setNewContent("");
        fetchArticles();
      }
    } catch {
      toast.error("記事の作成に失敗しました");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/knowledge/${id}`, { method: "DELETE" });
      if (res.ok) {
        toast.success("記事を削除しました");
        fetchArticles();
      }
    } catch {
      toast.error("記事の削除に失敗しました");
    }
  };

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>エラーが発生しました</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <Button variant="outline" size="sm" className="mt-2" onClick={fetchArticles}>再読み込み</Button>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">ナレッジベース</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="mr-2 h-4 w-4" />新規作成</Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>新規記事作成</DialogTitle>
              <DialogDescription>ナレッジベースに新しい記事を追加します。</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">タイトル *</Label>
                <Input id="title" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="記事タイトルを入力" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">カテゴリ *</Label>
                <Select value={newCategory} onValueChange={setNewCategory}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FAQ">FAQ</SelectItem>
                    <SelectItem value="返品ポリシー">返品ポリシー</SelectItem>
                    <SelectItem value="商品情報">商品情報</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">内容 *</Label>
                <Textarea id="content" value={newContent} onChange={(e) => setNewContent(e.target.value)} placeholder="記事の内容を入力" rows={6} />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>キャンセル</Button>
              <Button onClick={handleCreate}>作成</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Article detail dialog */}
      <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
        <DialogContent className="max-w-2xl">
          {selectedArticle && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedArticle.title}</DialogTitle>
                <DialogDescription className="flex items-center gap-2">
                  <Badge variant="outline">{selectedArticle.category}</Badge>
                  <Badge className={selectedArticle.status === "公開" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>{selectedArticle.status}</Badge>
                </DialogDescription>
              </DialogHeader>
              <ScrollArea className="max-h-[400px]">
                <p className="text-sm whitespace-pre-wrap">{selectedArticle.content}</p>
              </ScrollArea>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{selectedArticle.views} 閲覧</span>
                <span className="flex items-center gap-1"><ThumbsUp className="h-3 w-3" />{selectedArticle.helpful_count} 役に立った</span>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="タイトル、内容で検索..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-28"><SelectValue placeholder="ステータス" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="全て">全て</SelectItem>
            <SelectItem value="公開">公開</SelectItem>
            <SelectItem value="下書き">下書き</SelectItem>
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-32"><SelectValue placeholder="カテゴリ" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="全て">全て</SelectItem>
            <SelectItem value="FAQ">FAQ</SelectItem>
            <SelectItem value="返品ポリシー">返品ポリシー</SelectItem>
            <SelectItem value="商品情報">商品情報</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-28"><SelectValue placeholder="並び替え" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="created_at">作成日</SelectItem>
            <SelectItem value="views">閲覧数</SelectItem>
            <SelectItem value="title">タイトル</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="text-sm text-muted-foreground">全 {meta.total} 件中 {(meta.page - 1) * meta.per_page + 1}-{Math.min(meta.page * meta.per_page, meta.total)} 件を表示</div>

      {loading ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-12 w-full" />)}</div>
      ) : articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <BookOpen className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">まだ記事がありません</h3>
          <p className="text-muted-foreground mt-1 max-w-sm">最初の記事を作成して始めましょう。</p>
          <Button className="mt-4" onClick={() => setDialogOpen(true)}><Plus className="mr-2 h-4 w-4" />新規作成</Button>
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>タイトル</TableHead>
              <TableHead className="w-24">カテゴリ</TableHead>
              <TableHead className="w-20">ステータス</TableHead>
              <TableHead className="w-20">閲覧数</TableHead>
              <TableHead className="w-20">役立ち</TableHead>
              <TableHead className="w-28">更新日</TableHead>
              <TableHead className="w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {articles.map((article) => (
              <TableRow key={article.id} className="cursor-pointer" onClick={() => setSelectedArticle(article)}>
                <TableCell className="font-medium">{article.title}</TableCell>
                <TableCell><Badge variant="outline">{article.category}</Badge></TableCell>
                <TableCell><Badge className={article.status === "公開" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>{article.status}</Badge></TableCell>
                <TableCell className="text-muted-foreground">{article.views}</TableCell>
                <TableCell className="text-muted-foreground">{article.helpful_count}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{new Date(article.updated_at).toLocaleDateString("ja-JP")}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" onClick={(e) => { e.stopPropagation(); handleDelete(article.id); }}>
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}

      {meta.total_pages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#" onClick={(e) => { e.preventDefault(); setPage(Math.max(1, page - 1)); }} /></PaginationItem>
            {Array.from({ length: meta.total_pages }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}><PaginationLink href="#" isActive={p === page} onClick={(e) => { e.preventDefault(); setPage(p); }}>{p}</PaginationLink></PaginationItem>
            ))}
            <PaginationItem><PaginationNext href="#" onClick={(e) => { e.preventDefault(); setPage(Math.min(meta.total_pages, page + 1)); }} /></PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  );
}
