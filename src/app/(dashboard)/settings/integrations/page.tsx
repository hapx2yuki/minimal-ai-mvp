"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Plug, ShoppingCart, Headphones, MessageSquare, Truck, CreditCard, Settings } from "lucide-react";
import { toast } from "sonner";
import type { Integration } from "@/lib/types";

const typeIcons: Record<string, React.ReactNode> = {
  "ECプラットフォーム": <ShoppingCart className="h-5 w-5" />,
  "ヘルプデスク": <Headphones className="h-5 w-5" />,
  "メッセージング": <MessageSquare className="h-5 w-5" />,
  "物流": <Truck className="h-5 w-5" />,
  "決済": <CreditCard className="h-5 w-5" />,
};

const statusBadge = (status: string) => {
  switch (status) {
    case "接続済み": return <Badge className="bg-green-100 text-green-800">接続済み</Badge>;
    case "未接続": return <Badge variant="secondary">未接続</Badge>;
    case "エラー": return <Badge variant="destructive">エラー</Badge>;
    default: return <Badge variant="outline">{status}</Badge>;
  }
};

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { integrations: seedIntegrations } = await import("@/lib/seed-data");
      setIntegrations(seedIntegrations);
    } catch {
      setError("連携設定の取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, []);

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
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />
        <div className="grid gap-4 md:grid-cols-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-48" />)}</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Plug className="h-6 w-6" />連携設定</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => (
          <Card key={integration.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-muted rounded-lg">
                    {typeIcons[integration.type] || <Plug className="h-5 w-5" />}
                  </div>
                  <div>
                    <CardTitle className="text-base">{integration.name}</CardTitle>
                    <CardDescription>{integration.type}</CardDescription>
                  </div>
                </div>
                {statusBadge(integration.status)}
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{integration.description}</p>
              {integration.last_synced && (
                <p className="text-xs text-muted-foreground mt-2">
                  最終同期: {new Date(integration.last_synced).toLocaleString("ja-JP")}
                </p>
              )}
            </CardContent>
            <Separator />
            <CardFooter className="pt-4 flex justify-between">
              <div className="flex items-center gap-2">
                <Switch checked={integration.status === "接続済み"} onCheckedChange={() => toast.success(`${integration.name}のステータスを更新しました`)} />
                <span className="text-sm text-muted-foreground">{integration.status === "接続済み" ? "有効" : "無効"}</span>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Settings className="mr-2 h-4 w-4" />
                    設定
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{integration.name} 設定</DialogTitle>
                    <DialogDescription>APIキーと接続設定を管理します。</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>APIキー</Label>
                      <Input type="password" value={integration.api_key_configured ? "••••••••••••••••" : ""} placeholder="APIキーを入力" readOnly />
                    </div>
                    <div className="space-y-2">
                      <Label>Webhook URL</Label>
                      <Input value={`https://api.minimal-ai.jp/webhooks/${integration.id}`} readOnly />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={() => toast.success("設定を保存しました")}>保存</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
