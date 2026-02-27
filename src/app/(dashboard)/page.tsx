"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { TrendingUp, TrendingDown, Zap, Star, Clock, Banknote, AlertCircle, Ticket as TicketIcon } from "lucide-react";
import Link from "next/link";
import {
  AreaChart, Area, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import type { DashboardKPIs, AnalyticsSnapshot, TicketStats } from "@/lib/types";

const COLORS = ["#3b82f6", "#ef4444", "#f59e0b", "#10b981", "#8b5cf6", "#ec4899", "#06b6d4"];

export default function DashboardPage() {
  const [period, setPeriod] = useState("30");
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [trends, setTrends] = useState<AnalyticsSnapshot[]>([]);
  const [ticketStats, setTicketStats] = useState<TicketStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [dashRes, trendRes] = await Promise.all([
        fetch(`/api/analytics/dashboard?days=${period}`),
        fetch(`/api/analytics/trends?days=${period}`),
      ]);
      if (!dashRes.ok || !trendRes.ok) throw new Error("fetch failed");
      const dashData = await dashRes.json();
      const trendData = await trendRes.json();
      setKpis(dashData.data.kpis);
      setTicketStats(dashData.data.ticket_stats);
      setTrends(trendData.data);
    } catch {
      setError("ダッシュボードデータの読み込みに失敗いたしました。");
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>データの取得に失敗しました</AlertTitle>
        <AlertDescription>
          {error}お手数ですが、ページを再読み込みいただくか、しばらくしてから再度お試しください。
        </AlertDescription>
        <Button variant="outline" size="sm" className="mt-2" onClick={fetchData}>再読み込み</Button>
      </Alert>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i}><CardHeader className="pb-2"><Skeleton className="h-4 w-24" /></CardHeader><CardContent><Skeleton className="h-8 w-20" /><Skeleton className="h-3 w-32 mt-2" /></CardContent></Card>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="md:col-span-2"><CardHeader><Skeleton className="h-4 w-32" /></CardHeader><CardContent><Skeleton className="h-64 w-full" /></CardContent></Card>
          <Card><CardHeader><Skeleton className="h-4 w-32" /></CardHeader><CardContent><Skeleton className="h-64 w-full" /></CardContent></Card>
          <Card><CardHeader><Skeleton className="h-4 w-32" /></CardHeader><CardContent><Skeleton className="h-64 w-full" /></CardContent></Card>
        </div>
      </div>
    );
  }

  const categoryData = ticketStats ? Object.entries(ticketStats.by_category).map(([name, value]) => ({ name, value })).filter(d => d.value > 0) : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">ダッシュボード</h1>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">7日間</SelectItem>
            <SelectItem value="30">30日間</SelectItem>
            <SelectItem value="90">90日間</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">自動化率</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis?.automation_rate}%</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              {kpis && kpis.automation_rate_change >= 0 ? <TrendingUp className="h-3 w-3 text-green-500" /> : <TrendingDown className="h-3 w-3 text-red-500" />}
              前期比 {kpis && kpis.automation_rate_change >= 0 ? "+" : ""}{kpis?.automation_rate_change}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CSATスコア</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis?.csat_score}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              {kpis && kpis.csat_score_change >= 0 ? <TrendingUp className="h-3 w-3 text-green-500" /> : <TrendingDown className="h-3 w-3 text-red-500" />}
              前期比 {kpis && kpis.csat_score_change >= 0 ? "+" : ""}{kpis?.csat_score_change}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均応答時間</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{kpis?.avg_response_time_sec}秒</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              {kpis && kpis.avg_response_time_change <= 0 ? <TrendingUp className="h-3 w-3 text-green-500" /> : <TrendingDown className="h-3 w-3 text-red-500" />}
              前期比 {kpis?.avg_response_time_change}秒
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">コスト削減額</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">¥{kpis?.cost_saved_jpy.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              {kpis && kpis.cost_saved_change >= 0 ? <TrendingUp className="h-3 w-3 text-green-500" /> : <TrendingDown className="h-3 w-3 text-red-500" />}
              前期比 {kpis && kpis.cost_saved_change >= 0 ? "+" : ""}{kpis?.cost_saved_change}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts + Activity */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">チケット推移</CardTitle>
            <CardDescription>自動解決・手動解決・エスカレーション</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v: string) => v.slice(5)} />
                <YAxis tick={{ fontSize: 11 }} />
                <RechartsTooltip />
                <Legend />
                <Area type="monotone" dataKey="auto_resolved" name="自動解決" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                <Area type="monotone" dataKey="manual_resolved" name="手動解決" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                <Area type="monotone" dataKey="escalated" name="エスカレーション" stackId="1" stroke="#ef4444" fill="#ef4444" fillOpacity={0.6} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">カテゴリ構成比</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="value" label={({ name, percent }) => `${name || ''} ${((percent || 0) * 100).toFixed(0)}%`}>
                  {categoryData.map((_, idx) => (
                    <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                  ))}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">直近アクティビティ</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[300px] px-4">
              {ticketStats && Object.entries(ticketStats.by_status).map(([status, count], idx) => (
                <div key={status}>
                  <div className="flex items-center justify-between py-3">
                    <div className="flex items-center gap-2">
                      <TicketIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{status}</span>
                    </div>
                    <Badge variant={status === "解決済み" ? "default" : status === "エスカレーション" ? "destructive" : "secondary"}>
                      {count}件
                    </Badge>
                  </div>
                  {idx < Object.entries(ticketStats.by_status).length - 1 && <Separator />}
                </div>
              ))}
              <Separator className="my-2" />
              <Button variant="ghost" className="w-full text-sm" asChild>
                <Link href="/tickets">全チケットを表示</Link>
              </Button>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
