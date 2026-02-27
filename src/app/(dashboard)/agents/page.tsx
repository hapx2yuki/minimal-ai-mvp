"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Bot, AlertCircle, Search, Plus, Zap, Star, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import type { AIAgent } from "@/lib/types";

const statusBadge = (status: string) => {
  switch (status) {
    case "稼働中": return <Badge className="bg-green-100 text-green-800">稼働中</Badge>;
    case "トレーニング中": return <Badge className="bg-yellow-100 text-yellow-800">トレーニング中</Badge>;
    case "停止": return <Badge className="bg-gray-100 text-gray-800">停止</Badge>;
    default: return <Badge variant="outline">{status}</Badge>;
  }
};

export default function AgentsPage() {
  const [agents, setAgents] = useState<AIAgent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("全て");

  const fetchAgents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ per_page: "100" });
      if (search) params.set("q", search);
      if (statusFilter !== "全て") params.set("status", statusFilter);
      const res = await fetch(`/api/agents?${params}`);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setAgents(data.data);
    } catch {
      setError("エージェントの取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => { fetchAgents(); }, [fetchAgents]);

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>エラーが発生しました</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <Button variant="outline" size="sm" className="mt-2" onClick={fetchAgents}>再読み込み</Button>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">AIエージェント</h1>
        <Button onClick={() => toast.success("エージェント作成画面（デモ）")}>
          <Plus className="mr-2 h-4 w-4" />
          新規作成
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="エージェント名で検索..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36"><SelectValue placeholder="ステータス" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="全て">全てのステータス</SelectItem>
            <SelectItem value="稼働中">稼働中</SelectItem>
            <SelectItem value="トレーニング中">トレーニング中</SelectItem>
            <SelectItem value="停止">停止</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}><CardHeader><Skeleton className="h-6 w-40" /><Skeleton className="h-4 w-full mt-2" /></CardHeader><CardContent><Skeleton className="h-20" /></CardContent></Card>
          ))}
        </div>
      ) : agents.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Bot className="h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold">まだエージェントがありません</h3>
          <p className="text-muted-foreground mt-1 max-w-sm">最初のAIエージェントを作成して始めましょう。</p>
          <Button className="mt-4"><Plus className="mr-2 h-4 w-4" />新規作成</Button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {agents.map((agent) => (
            <Card key={agent.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">{agent.name}</CardTitle>
                  {statusBadge(agent.status)}
                </div>
                <CardDescription className="line-clamp-2">{agent.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground"><Zap className="h-3 w-3" />自動化率</span>
                    <span className="font-medium">{agent.automation_rate}%</span>
                  </div>
                  <Progress value={agent.automation_rate} className="h-2" />
                </div>
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground"><Star className="h-3 w-3" />CSAT</span>
                  <span className="font-medium">{agent.csat_score}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="flex items-center gap-1 text-muted-foreground"><CheckCircle2 className="h-3 w-3" />解決数</span>
                  <span className="font-medium">{agent.total_resolved.toLocaleString()}件</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href={`/agents/${agent.id}`}>詳細を見る</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
