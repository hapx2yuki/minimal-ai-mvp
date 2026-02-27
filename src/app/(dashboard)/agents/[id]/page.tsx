"use client";

import { useEffect, useState, useCallback, use } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertCircle, Save, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip } from "recharts";
import type { AIAgent, TrainingSession } from "@/lib/types";
import Link from "next/link";

const mockPerformance = Array.from({ length: 30 }, (_, i) => ({
  day: `${i + 1}日`,
  automation_rate: 75 + Math.random() * 15 + (i / 30) * 5,
  csat: 3.8 + Math.random() * 0.8 + (i / 30) * 0.4,
}));

export default function AgentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [agent, setAgent] = useState<AIAgent | null>(null);
  const [sessions, setSessions] = useState<TrainingSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/agents/${id}`);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setAgent(data.data);
      // Fetch training sessions for this agent
      const tsRes = await fetch(`/api/agents/${id}/train`).catch(() => null);
      if (tsRes && tsRes.ok) {
        const tsData = await tsRes.json();
        setSessions(tsData.data || []);
      }
    } catch {
      setError("エージェントの取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSave = async () => {
    if (!agent) return;
    try {
      const res = await fetch(`/api/agents/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(agent),
      });
      if (res.ok) {
        toast.success("エージェント設定を保存しました");
      }
    } catch {
      toast.error("保存に失敗しました");
    }
  };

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

  if (loading || !agent) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-64" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="/">ダッシュボード</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="/agents">AIエージェント</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink>{agent.name}</BreadcrumbLink></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">{agent.name}</h1>
          <Badge className={agent.status === "稼働中" ? "bg-green-100 text-green-800" : agent.status === "トレーニング中" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"}>
            {agent.status}
          </Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/training"><GraduationCap className="mr-2 h-4 w-4" />トレーニングを開始</Link>
          </Button>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            保存
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">概要</TabsTrigger>
          <TabsTrigger value="rules">ルール設定</TabsTrigger>
          <TabsTrigger value="performance">パフォーマンス</TabsTrigger>
          <TabsTrigger value="history">バージョン履歴</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4 mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">基本情報</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">エージェント名</Label>
                <Input id="name" value={agent.name} onChange={(e) => setAgent({ ...agent, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="desc">説明</Label>
                <Textarea id="desc" value={agent.description} onChange={(e) => setAgent({ ...agent, description: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>ステータス</Label>
                <Select value={agent.status} onValueChange={(v) => setAgent({ ...agent, status: v as AIAgent["status"] })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="稼働中">稼働中</SelectItem>
                    <SelectItem value="トレーニング中">トレーニング中</SelectItem>
                    <SelectItem value="停止">停止</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>敬語レベル</Label>
                <Select value={agent.keigo_level} onValueChange={(v) => setAgent({ ...agent, keigo_level: v })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="丁寧語">丁寧語</SelectItem>
                    <SelectItem value="尊敬語">尊敬語</SelectItem>
                    <SelectItem value="謙譲語">謙譲語</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">自動化率</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{agent.automation_rate}%</p></CardContent></Card>
            <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">CSATスコア</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{agent.csat_score}</p></CardContent></Card>
            <Card><CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">解決数</CardTitle></CardHeader><CardContent><p className="text-2xl font-bold">{agent.total_resolved.toLocaleString()}</p></CardContent></Card>
          </div>
        </TabsContent>

        <TabsContent value="rules" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">対応ルール</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">自動返金の実行</p>
                  <p className="text-sm text-muted-foreground">5,000円以下の返金を自動実行</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">配送追跡の自動応答</p>
                  <p className="text-sm text-muted-foreground">配送状況の問い合わせに自動で追跡情報を返す</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">エスカレーション条件</p>
                  <p className="text-sm text-muted-foreground">3回やり取り後に解決しない場合、人間にエスカレーション</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">クーポン自動発行</p>
                  <p className="text-sm text-muted-foreground">配送遅延時に500円クーポンを自動発行</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">パフォーマンス推移（30日間）</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <RechartsTooltip />
                  <Line type="monotone" dataKey="automation_rate" name="自動化率(%)" stroke="#3b82f6" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">トレーニング履歴</CardTitle></CardHeader>
            <CardContent>
              {sessions.length === 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>日時</TableHead>
                      <TableHead>トレーナー</TableHead>
                      <TableHead>指示内容</TableHead>
                      <TableHead>ステータス</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground py-8">まだトレーニング履歴がありません</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>日時</TableHead>
                      <TableHead>トレーナー</TableHead>
                      <TableHead>指示内容</TableHead>
                      <TableHead>ステータス</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {sessions.map((s) => (
                      <TableRow key={s.id}>
                        <TableCell className="text-xs">{new Date(s.created_at).toLocaleString("ja-JP")}</TableCell>
                        <TableCell>{s.trainer_name}</TableCell>
                        <TableCell className="max-w-xs truncate">{s.user_input}</TableCell>
                        <TableCell><Badge variant={s.status === "適用済み" ? "default" : s.status === "却下" ? "destructive" : "secondary"}>{s.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
