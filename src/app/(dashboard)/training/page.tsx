"use client";

import { useEffect, useState, useCallback } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Send, AlertCircle, Bot, User, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import type { AIAgent, TrainingSession } from "@/lib/types";

const templates = [
  "返品ポリシーを更新してください",
  "敬語レベルを調整してください",
  "新商品FAQを追加してください",
  "配送遅延対応を更新してください",
  "季節の挨拶文を変更してください",
];

interface ChatMsg {
  role: "user" | "ai";
  content: string;
  timestamp: string;
}

export default function TrainingPage() {
  const [agents, setAgents] = useState<AIAgent[]>([]);
  const [selectedAgent, setSelectedAgent] = useState<string>("");
  const [sessions, setSessions] = useState<TrainingSession[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const fetchAgents = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/agents?per_page=100");
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setAgents(data.data);
      if (data.data.length > 0) setSelectedAgent(data.data[0].id);
    } catch {
      setError("エージェントの取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAgents(); }, [fetchAgents]);

  useEffect(() => {
    // Load existing training sessions when agent changes
    if (!selectedAgent) return;
    const loadSessions = async () => {
      try {
        // Use the seed data directly since we don't have a list endpoint for training
        const { trainingSessions } = await import("@/lib/seed-data");
        setSessions(trainingSessions.filter(s => s.agent_id === selectedAgent));
      } catch { /* ignore */ }
    };
    loadSessions();
  }, [selectedAgent]);

  const handleSend = async () => {
    if (!input.trim() || !selectedAgent) return;
    setSending(true);
    const userMsg: ChatMsg = { role: "user", content: input, timestamp: new Date().toISOString() };
    setChatMessages(prev => [...prev, userMsg]);
    setInput("");

    try {
      const res = await fetch(`/api/agents/${selectedAgent}/train`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_input: userMsg.content, trainer_name: "管理者" }),
      });
      if (res.ok) {
        const data = await res.json();
        const aiMsg: ChatMsg = { role: "ai", content: data.data.ai_response, timestamp: new Date().toISOString() };
        setChatMessages(prev => [...prev, aiMsg]);
        toast.success("トレーニング指示を送信しました");
      }
    } catch {
      toast.error("トレーニングの送信に失敗しました");
    } finally {
      setSending(false);
    }
  };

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

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <div className="grid gap-4 md:grid-cols-4">
          <Skeleton className="h-96" />
          <Skeleton className="h-96 md:col-span-2" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  const currentAgent = agents.find(a => a.id === selectedAgent);

  return (
    <div className="space-y-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="/">ダッシュボード</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink>AIトレーニング</BreadcrumbLink></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <GraduationCap className="h-6 w-6" />
          AIマネージャー トレーニング
        </h1>
        <Select value={selectedAgent} onValueChange={setSelectedAgent}>
          <SelectTrigger className="w-56"><SelectValue placeholder="エージェント選択" /></SelectTrigger>
          <SelectContent>
            {agents.map(a => (
              <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {/* History */}
        <Card className="md:col-span-1">
          <CardHeader><CardTitle className="text-base">トレーニング履歴</CardTitle></CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[500px]">
              {sessions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-8 text-center px-4">
                  <GraduationCap className="h-8 w-8 text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">まだ履歴がありません</p>
                </div>
              ) : (
                <div className="space-y-1 p-2">
                  {sessions.map(s => (
                    <div key={s.id} className="rounded-lg border p-3 space-y-1 hover:bg-muted/50 cursor-pointer">
                      <div className="flex items-center justify-between">
                        <Badge variant={s.status === "適用済み" ? "default" : s.status === "却下" ? "destructive" : "secondary"} className="text-[10px]">{s.status}</Badge>
                        <span className="text-[10px] text-muted-foreground">{new Date(s.created_at).toLocaleDateString("ja-JP")}</span>
                      </div>
                      <p className="text-xs line-clamp-2">{s.user_input}</p>
                      <p className="text-[10px] text-muted-foreground">{s.trainer_name}</p>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">
              {currentAgent ? `${currentAgent.name} をトレーニング` : "エージェントを選択してください"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[380px] mb-4 pr-4">
              {chatMessages.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full py-16 text-center">
                  <Bot className="h-12 w-12 text-muted-foreground mb-3" />
                  <p className="text-muted-foreground">自然言語でAIエージェントの挙動を改善できます。</p>
                  <p className="text-xs text-muted-foreground mt-1">下のテンプレートから始めることもできます。</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {chatMessages.map((msg, i) => (
                    <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className={msg.role === "ai" ? "bg-primary/10" : "bg-blue-100"}>
                          {msg.role === "ai" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`max-w-[75%] rounded-lg p-3 ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        <span className="text-[10px] opacity-70 mt-1 block">{new Date(msg.timestamp).toLocaleTimeString("ja-JP")}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>

            <div className="flex flex-wrap gap-2 mb-3">
              {templates.map((t) => (
                <Button key={t} variant="outline" size="sm" className="text-xs" onClick={() => setInput(t)}>{t}</Button>
              ))}
            </div>

            <div className="flex gap-2">
              <Input placeholder="トレーニング指示を入力..." value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); } }} />
              <Button onClick={handleSend} disabled={sending || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Preview Panel */}
        <Card className="md:col-span-1">
          <CardHeader><CardTitle className="text-base">応答プレビュー</CardTitle></CardHeader>
          <CardContent>
            <Tabs defaultValue="before">
              <TabsList className="w-full">
                <TabsTrigger value="before" className="flex-1">変更前</TabsTrigger>
                <TabsTrigger value="after" className="flex-1">変更後</TabsTrigger>
              </TabsList>
              <TabsContent value="before" className="mt-3">
                <div className="rounded-lg border p-3 text-sm bg-muted/50">
                  <p className="text-muted-foreground">お問い合わせいただきありがとうございます。</p>
                  <Separator className="my-2" />
                  <p className="text-xs text-muted-foreground">現在の応答テンプレート</p>
                </div>
              </TabsContent>
              <TabsContent value="after" className="mt-3">
                <div className="rounded-lg border p-3 text-sm bg-green-50">
                  <p>立春の候、お問い合わせいただきありがとうございます。</p>
                  <Separator className="my-2" />
                  <Badge className="bg-green-100 text-green-800 text-[10px]">変更あり</Badge>
                  <p className="text-xs text-muted-foreground mt-1">季節挨拶が追加されました</p>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
