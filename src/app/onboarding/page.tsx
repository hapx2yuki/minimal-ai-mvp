"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkles, ArrowRight, ArrowLeft, Check, ShoppingCart, Plug, Bot, BookOpen, MessageSquare } from "lucide-react";
import { toast } from "sonner";

const steps = [
  { title: "企業情報", icon: Sparkles },
  { title: "Shopify連携", icon: ShoppingCart },
  { title: "追加連携", icon: Plug },
  { title: "AIエージェント", icon: Bot },
  { title: "ナレッジベース", icon: BookOpen },
  { title: "テスト会話", icon: MessageSquare },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const progress = ((step + 1) / steps.length) * 100;

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      toast.success("セットアップが完了しました！");
      router.push("/");
    }
  };

  const handlePrev = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">ステップ {step + 1} / {steps.length}</span>
            <span className="font-medium">{steps[step].title}</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs ${i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {i < step ? <Check className="h-4 w-4" /> : i + 1}
                </div>
                <span className="text-[10px] text-muted-foreground hidden md:block">{s.title}</span>
              </div>
            ))}
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {(() => { const Icon = steps[step].icon; return <Icon className="h-5 w-5" />; })()}
              {steps[step].title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="max-h-[400px]">
              {step === 0 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>会社名 *</Label>
                    <Input placeholder="株式会社サンプル" />
                  </div>
                  <div className="space-y-2">
                    <Label>担当者名 *</Label>
                    <Input placeholder="田中太郎" />
                  </div>
                  <div className="space-y-2">
                    <Label>メールアドレス *</Label>
                    <Input type="email" placeholder="admin@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>業種</Label>
                    <Select defaultValue="fashion">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="fashion">ファッション</SelectItem>
                        <SelectItem value="electronics">電子機器</SelectItem>
                        <SelectItem value="food">食品</SelectItem>
                        <SelectItem value="cosmetics">化粧品</SelectItem>
                        <SelectItem value="other">その他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>月間チケット数（予想）</Label>
                    <Select defaultValue="500-2000">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0-500">500件未満</SelectItem>
                        <SelectItem value="500-2000">500-2,000件</SelectItem>
                        <SelectItem value="2000-10000">2,000-10,000件</SelectItem>
                        <SelectItem value="10000+">10,000件以上</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="rounded-lg border p-4 bg-muted/50">
                    <div className="flex items-center gap-3 mb-3">
                      <ShoppingCart className="h-8 w-8 text-green-600" />
                      <div>
                        <p className="font-medium">Shopify Japan</p>
                        <p className="text-sm text-muted-foreground">ECプラットフォームとの連携</p>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <div className="space-y-3">
                      <div className="space-y-2">
                        <Label>ストアURL</Label>
                        <Input placeholder="your-store.myshopify.com" />
                      </div>
                      <div className="space-y-2">
                        <Label>APIキー</Label>
                        <Input placeholder="Shopify APIキーを入力" type="password" />
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">Shopify管理画面 → 設定 → アプリ開発 からAPIキーを取得してください</p>
                </div>
              )}
              {step === 2 && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">追加で連携するサービスを選択してください（後から設定も可能です）</p>
                  <div className="space-y-3">
                    {[
                      { name: "Zendesk", desc: "既存のヘルプデスクチケットを自動インポート" },
                      { name: "LINE Messaging API", desc: "LINE経由の問い合わせを自動取り込み" },
                      { name: "ヤマト運輸API", desc: "配送追跡の自動化" },
                      { name: "GMO Payment Gateway", desc: "返金処理の自動実行" },
                    ].map((item) => (
                      <div key={item.name} className="flex items-center gap-3 rounded-lg border p-3">
                        <Checkbox id={item.name} />
                        <div className="flex-1">
                          <Label htmlFor={item.name} className="font-medium">{item.name}</Label>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {step === 3 && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">AIエージェントの初期設定を行います。</p>
                  <div className="space-y-3">
                    {["汎用サポートエージェント", "返品スペシャリスト", "配送トラッカー"].map((name) => (
                      <div key={name} className="flex items-center justify-between rounded-lg border p-3">
                        <div className="flex items-center gap-3">
                          <Bot className="h-5 w-5 text-primary" />
                          <div>
                            <p className="font-medium text-sm">{name}</p>
                            <Badge variant="outline" className="text-[10px]">推奨</Badge>
                          </div>
                        </div>
                        <Checkbox defaultChecked />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <Label>応答の敬語レベル</Label>
                    <Select defaultValue="丁寧語">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="丁寧語">丁寧語</SelectItem>
                        <SelectItem value="尊敬語">尊敬語</SelectItem>
                        <SelectItem value="謙譲語">謙譲語</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
              {step === 4 && (
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">ナレッジベースをインポートします。AIエージェントはこれらの情報を基に回答を生成します。</p>
                  <div className="rounded-lg border-2 border-dashed p-8 text-center">
                    <BookOpen className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm font-medium">ファイルをドラッグ＆ドロップ</p>
                    <p className="text-xs text-muted-foreground mt-1">CSV, PDF, DOCX形式に対応</p>
                    <Button variant="outline" size="sm" className="mt-3">ファイルを選択</Button>
                  </div>
                  <Separator />
                  <div className="flex items-center gap-2">
                    <Checkbox id="sample" defaultChecked />
                    <Label htmlFor="sample" className="text-sm font-normal">サンプルナレッジベースを使用する（推奨）</Label>
                  </div>
                </div>
              )}
              {step === 5 && (
                <div className="space-y-4">
                  <div className="rounded-lg bg-green-50 p-4 text-center">
                    <Check className="h-12 w-12 mx-auto text-green-600 mb-2" />
                    <h3 className="text-lg font-semibold text-green-800">セットアップ完了！</h3>
                    <p className="text-sm text-green-700 mt-1">AIエージェントがチケットを自動解決する準備ができました。</p>
                  </div>
                  <div className="rounded-lg border p-4 space-y-3">
                    <p className="font-medium">テスト会話デモ</p>
                    <div className="rounded-lg bg-muted p-3">
                      <p className="text-sm">顧客: 「注文番号ORD-001のキャンセルをお願いします」</p>
                    </div>
                    <div className="rounded-lg bg-primary/5 border p-3">
                      <p className="text-sm">AI: 「ご注文番号ORD-001のキャンセルリクエストを承りました。発送前でございますので、即座にキャンセル処理を完了いたしました。」</p>
                      <Badge className="mt-2 bg-green-100 text-green-800">0.8秒で自動解決</Badge>
                    </div>
                  </div>
                </div>
              )}
            </ScrollArea>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="outline" onClick={handlePrev} disabled={step === 0}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              戻る
            </Button>
            <Button onClick={handleNext}>
              {step === steps.length - 1 ? "ダッシュボードへ" : "次へ"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
