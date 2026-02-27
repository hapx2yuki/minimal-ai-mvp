"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Settings, User, Bell, Shield } from "lucide-react";
import { toast } from "sonner";

export default function AccountPage() {
  const [name, setName] = useState("田中マネージャー");
  const [email, setEmail] = useState("tanaka.manager@example.com");
  const [company, setCompany] = useState("Minimal AI デモ株式会社");
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [notifyEscalation, setNotifyEscalation] = useState(true);
  const [notifyTraining, setNotifyTraining] = useState(false);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold flex items-center gap-2"><Settings className="h-6 w-6" />アカウント設定</h1>

      <Tabs defaultValue="profile">
        <TabsList>
          <TabsTrigger value="profile"><User className="mr-2 h-4 w-4" />プロフィール</TabsTrigger>
          <TabsTrigger value="notifications"><Bell className="mr-2 h-4 w-4" />通知</TabsTrigger>
          <TabsTrigger value="security"><Shield className="mr-2 h-4 w-4" />セキュリティ</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4 space-y-4">
          <Card>
            <CardHeader><CardTitle className="text-base">プロフィール情報</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg">田中</AvatarFallback>
                </Avatar>
                <Button variant="outline" size="sm">画像を変更</Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">氏名</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">メールアドレス</Label>
                  <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">会社名</Label>
                  <Input id="company" value={company} onChange={(e) => setCompany(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>ロール</Label>
                  <Select defaultValue="admin">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">管理者</SelectItem>
                      <SelectItem value="manager">マネージャー</SelectItem>
                      <SelectItem value="agent">エージェント</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button onClick={() => toast.success("プロフィールを保存しました")}>保存</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-base">プラン情報</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between"><span className="text-muted-foreground">現在のプラン</span><span className="font-medium">Professional</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">月額料金</span><span className="font-medium">¥200,000</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">チケット上限</span><span className="font-medium">10,000件/月</span></div>
              <Separator className="my-2" />
              <Button variant="outline" size="sm">プランを変更</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">通知設定</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">メール通知</p>
                  <p className="text-sm text-muted-foreground">重要な更新をメールで受信</p>
                </div>
                <Switch checked={notifyEmail} onCheckedChange={setNotifyEmail} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">エスカレーション通知</p>
                  <p className="text-sm text-muted-foreground">チケットがエスカレーションされた時に通知</p>
                </div>
                <Switch checked={notifyEscalation} onCheckedChange={setNotifyEscalation} />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">トレーニング完了通知</p>
                  <p className="text-sm text-muted-foreground">AIトレーニングが完了した時に通知</p>
                </div>
                <Switch checked={notifyTraining} onCheckedChange={setNotifyTraining} />
              </div>
              <Separator />
              <Button onClick={() => toast.success("通知設定を保存しました")}>保存</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <Card>
            <CardHeader><CardTitle className="text-base">パスワード変更</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>現在のパスワード</Label>
                <Input type="password" placeholder="現在のパスワードを入力" />
              </div>
              <div className="space-y-2">
                <Label>新しいパスワード</Label>
                <Input type="password" placeholder="新しいパスワードを入力" />
              </div>
              <div className="space-y-2">
                <Label>パスワード確認</Label>
                <Input type="password" placeholder="新しいパスワードを再入力" />
              </div>
              <Button onClick={() => toast.success("パスワードを変更しました")}>変更</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
