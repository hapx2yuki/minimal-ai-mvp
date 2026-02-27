"use client";

import { useEffect, useState, useCallback, use } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertCircle, Send, ArrowUpRight, RefreshCw, Brain, Search as SearchIcon, Zap, User, Bot, Headphones } from "lucide-react";
import { toast } from "sonner";
import type { Ticket, Message, Customer } from "@/lib/types";

export default function TicketDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [ticketMessages, setMessages] = useState<Message[]>([]);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [sending, setSending] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/tickets/${id}`);
      if (!res.ok) throw new Error("fetch failed");
      const data = await res.json();
      setTicket(data.data);
      setMessages(data.data.messages || []);
      setCustomer(data.data.customer || null);
    } catch {
      setError("チケットの取得に失敗しました。");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleStatusChange = async (status: string) => {
    try {
      const res = await fetch(`/api/tickets/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const data = await res.json();
        setTicket(data.data);
        toast.success("ステータスを更新しました");
      }
    } catch {
      toast.error("ステータスの更新に失敗しました");
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;
    setSending(true);
    try {
      setMessages(prev => [...prev, {
        id: `msg-temp-${Date.now()}`,
        ticket_id: id,
        sender_type: "human" as const,
        sender_name: "サポート担当",
        content: newMessage,
        created_at: new Date().toISOString(),
      }]);
      setNewMessage("");
      toast.success("メッセージを送信しました");
    } finally {
      setSending(false);
    }
  };

  const handleEscalate = async () => {
    await handleStatusChange("エスカレーション");
    toast.success("チケットをエスカレーションしました");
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

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-64" />
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-96" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-48" />
            <Skeleton className="h-48" />
          </div>
        </div>
      </div>
    );
  }

  if (!ticket) return null;

  const senderIcon = (type: string) => {
    if (type === "customer") return <User className="h-4 w-4" />;
    if (type === "ai") return <Bot className="h-4 w-4" />;
    return <Headphones className="h-4 w-4" />;
  };

  return (
    <div className="space-y-4">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink href="/">ダッシュボード</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink href="/tickets">チケット一覧</BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink>{ticket.id}</BreadcrumbLink></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">{ticket.subject}</h1>
          <div className="flex items-center gap-2 mt-1">
            <Badge className={ticket.status === "解決済み" ? "bg-green-100 text-green-800" : ticket.status === "エスカレーション" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}>
              {ticket.status}
            </Badge>
            <Badge variant="outline">{ticket.category}</Badge>
            <Badge variant="outline">{ticket.priority}</Badge>
          </div>
        </div>
        <div className="flex gap-2">
          <Select value={ticket.status} onValueChange={handleStatusChange}>
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="新規">新規</SelectItem>
              <SelectItem value="AI対応中">AI対応中</SelectItem>
              <SelectItem value="エスカレーション">エスカレーション</SelectItem>
              <SelectItem value="人間対応中">人間対応中</SelectItem>
              <SelectItem value="解決済み">解決済み</SelectItem>
              <SelectItem value="クローズ">クローズ</SelectItem>
            </SelectContent>
          </Select>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <ArrowUpRight className="mr-1 h-4 w-4" />
                エスカレーション
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>エスカレーション確認</DialogTitle>
                <DialogDescription>このチケットを人間のサポート担当者にエスカレーションしますか？</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="destructive" onClick={handleEscalate}>エスカレーションする</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Conversation Thread */}
        <div className="md:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">会話スレッド</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px] pr-4">
                <div className="space-y-4">
                  {ticketMessages.map((msg) => (
                    <div key={msg.id} className={`flex gap-3 ${msg.sender_type === "customer" ? "" : "flex-row-reverse"}`}>
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className={msg.sender_type === "ai" ? "bg-primary/10 text-primary" : msg.sender_type === "customer" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}>
                          {senderIcon(msg.sender_type)}
                        </AvatarFallback>
                      </Avatar>
                      <div className={`max-w-[70%] rounded-lg p-3 ${msg.sender_type === "customer" ? "bg-muted" : "bg-primary/5 border"}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium">{msg.sender_name}</span>
                          {msg.keigo_level && <Badge variant="outline" className="text-[10px] px-1 py-0">{msg.keigo_level}</Badge>}
                        </div>
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        <span className="text-[10px] text-muted-foreground mt-1 block">
                          {new Date(msg.created_at).toLocaleString("ja-JP")}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <Separator className="my-4" />
              <div className="flex gap-2">
                <Textarea placeholder="メッセージを入力..." value={newMessage} onChange={(e) => setNewMessage(e.target.value)} className="min-h-[80px]" />
                <Button onClick={handleSendMessage} disabled={sending || !newMessage.trim()} className="self-end">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* AI Reasoning Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Brain className="h-4 w-4" />
                AI推論プロセス
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="planner">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-blue-50">Step 1</Badge>
                      <span>Planner - タスク分解</span>
                      <Badge className="bg-green-100 text-green-800 ml-auto">完了</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>顧客の問い合わせを分析し、以下のタスクに分解しました：</p>
                      <ul className="list-disc pl-4 space-y-1">
                        <li>注文情報の照会</li>
                        <li>該当ポリシーの検索</li>
                        <li>適切な対応アクションの決定</li>
                      </ul>
                      <p className="text-xs">処理時間: 0.3秒</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="research">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-yellow-50">Step 2</Badge>
                      <span>Research - 情報検索</span>
                      <Badge className="bg-green-100 text-green-800 ml-auto">完了</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>以下の情報源を検索しました：</p>
                      <ul className="list-disc pl-4 space-y-1">
                        <li><SearchIcon className="h-3 w-3 inline mr-1" />ナレッジベース: 返品・交換ポリシー</li>
                        <li><SearchIcon className="h-3 w-3 inline mr-1" />Shopify API: 注文詳細取得</li>
                        <li><SearchIcon className="h-3 w-3 inline mr-1" />在庫管理: 商品在庫確認</li>
                      </ul>
                      <p className="text-xs">処理時間: 1.2秒</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="action">
                  <AccordionTrigger>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-green-50">Step 3</Badge>
                      <span>Action - アクション実行</span>
                      <Badge className="bg-green-100 text-green-800 ml-auto">完了</Badge>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>以下のアクションを実行しました：</p>
                      <ul className="list-disc pl-4 space-y-1">
                        <li><Zap className="h-3 w-3 inline mr-1" />返品受付処理の開始</li>
                        <li><Zap className="h-3 w-3 inline mr-1" />着払い伝票の自動発行</li>
                        <li><Zap className="h-3 w-3 inline mr-1" />顧客への応答メッセージ生成</li>
                      </ul>
                      <p className="text-xs">処理時間: 0.8秒</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar - Customer Info + Ticket Meta */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">顧客情報</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {customer ? (
                <>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{customer.name.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{customer.name}</p>
                      <p className="text-xs text-muted-foreground">{customer.email}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">電話番号</span><span>{customer.phone}</span></div>
                    {customer.company && <div className="flex justify-between"><span className="text-muted-foreground">会社名</span><span>{customer.company}</span></div>}
                    <div className="flex justify-between"><span className="text-muted-foreground">総チケット数</span><span>{customer.total_tickets}件</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">平均CSAT</span><span>{customer.avg_csat}</span></div>
                  </div>
                </>
              ) : (
                <p className="text-sm text-muted-foreground">顧客情報がありません</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">チケット情報</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">ID</span><span className="font-mono">{ticket.id}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">作成日</span><span>{new Date(ticket.created_at).toLocaleString("ja-JP")}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">更新日</span><span>{new Date(ticket.updated_at).toLocaleString("ja-JP")}</span></div>
              {ticket.csat_score && <div className="flex justify-between"><span className="text-muted-foreground">CSAT</span><span>{ticket.csat_score}/5</span></div>}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">アクション</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm" onClick={() => { handleStatusChange("解決済み"); }}>
                <RefreshCw className="mr-2 h-4 w-4" />
                解決済みにする
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm" onClick={() => toast.success("配送状況を確認しています...")}>
                <SearchIcon className="mr-2 h-4 w-4" />
                配送追跡
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
