"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertCircle, Download, TrendingUp, TrendingDown, Zap, Star, Clock, Banknote, BarChart3 } from "lucide-react";
import { toast } from "sonner";
import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import type { DashboardKPIs, AnalyticsSnapshot } from "@/lib/types";

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("30");
  const [kpis, setKpis] = useState<DashboardKPIs | null>(null);
  const [trends, setTrends] = useState<AnalyticsSnapshot[]>([]);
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
      setTrends(trendData.data);
    } catch {
      setError("分析データの取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, [period]);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>エラーが発生しました</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
        <Button variant="outline" size="sm" className="mt-2" onClick={fetchData}>再読み込み</Button>
      </Alert>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 md:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24" />)}</div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  const totalTickets = trends.reduce((sum, s) => sum + s.total_tickets, 0);
  const totalAutoResolved = trends.reduce((sum, s) => sum + s.auto_resolved, 0);
  const totalCostSaved = trends.reduce((sum, s) => sum + s.cost_saved_jpy, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><BarChart3 className="h-6 w-6" />分析・レポート</h1>
        <div className="flex gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-32"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7日間</SelectItem>
              <SelectItem value="30">30日間</SelectItem>
              <SelectItem value="90">90日間</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => toast.success("CSVエクスポートが完了しました")}>
            <Download className="mr-2 h-4 w-4" />エクスポート
          </Button>
        </div>
      </div>

      {/* Extended KPIs */}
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
            <CardTitle className="text-sm font-medium">総チケット数</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTickets.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">自動解決: {totalAutoResolved.toLocaleString()}件</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">累計コスト削減</CardTitle>
            <Banknote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">¥{totalCostSaved.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">1件あたり約¥850の削減</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <Tabs defaultValue="tickets">
        <TabsList>
          <TabsTrigger value="tickets">チケット推移</TabsTrigger>
          <TabsTrigger value="automation">自動化率推移</TabsTrigger>
          <TabsTrigger value="csat">CSAT推移</TabsTrigger>
          <TabsTrigger value="cost">コスト削減</TabsTrigger>
        </TabsList>

        <TabsContent value="tickets" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">チケット処理推移</CardTitle>
              <CardDescription>自動解決・手動解決・エスカレーションの内訳</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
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
        </TabsContent>

        <TabsContent value="automation" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">自動化率推移</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v: string) => v.slice(5)} />
                  <YAxis tick={{ fontSize: 11 }} domain={[60, 100]} />
                  <RechartsTooltip />
                  <Line type="monotone" dataKey="automation_rate" name="自動化率(%)" stroke="#3b82f6" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="csat" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">CSAT推移</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v: string) => v.slice(5)} />
                  <YAxis tick={{ fontSize: 11 }} domain={[3, 5]} />
                  <RechartsTooltip />
                  <Line type="monotone" dataKey="csat_avg" name="CSATスコア" stroke="#10b981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cost" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">日次コスト削減額</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={(v: string) => v.slice(5)} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={(v: number) => `¥${(v / 1000).toFixed(0)}k`} />
                  <RechartsTooltip formatter={(value) => `¥${Number(value).toLocaleString()}`} />
                  <Bar dataKey="cost_saved_jpy" name="コスト削減額(円)" fill="#8b5cf6" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">期間サマリー</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>指標</TableHead>
                <TableHead>現在期間</TableHead>
                <TableHead>前期比</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>平均自動化率</TableCell>
                <TableCell className="font-medium">{kpis?.automation_rate}%</TableCell>
                <TableCell>
                  <Badge className={kpis && kpis.automation_rate_change >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                    {kpis && kpis.automation_rate_change >= 0 ? "+" : ""}{kpis?.automation_rate_change}%
                  </Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>平均CSAT</TableCell>
                <TableCell className="font-medium">{kpis?.csat_score}</TableCell>
                <TableCell>
                  <Badge className={kpis && kpis.csat_score_change >= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                    {kpis && kpis.csat_score_change >= 0 ? "+" : ""}{kpis?.csat_score_change}
                  </Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>平均応答時間</TableCell>
                <TableCell className="font-medium">{kpis?.avg_response_time_sec}秒</TableCell>
                <TableCell>
                  <Badge className={kpis && kpis.avg_response_time_change <= 0 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                    {kpis?.avg_response_time_change}秒
                  </Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <Separator className="my-4" />
        </CardContent>
      </Card>
    </div>
  );
}
