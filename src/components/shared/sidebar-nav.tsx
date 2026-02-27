"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  LayoutDashboard, Ticket, Bot, GraduationCap,
  BookOpen, BarChart3, Plug, Settings, Menu, Sparkles,
} from "lucide-react";
import { useState } from "react";

const mainNavItems = [
  { label: "ダッシュボード", icon: LayoutDashboard, href: "/" },
  { label: "チケット", icon: Ticket, href: "/tickets" },
  { label: "AIエージェント", icon: Bot, href: "/agents" },
  { label: "AIトレーニング", icon: GraduationCap, href: "/training" },
  { label: "ナレッジベース", icon: BookOpen, href: "/knowledge" },
  { label: "分析", icon: BarChart3, href: "/analytics" },
];

const settingsNavItems = [
  { label: "連携設定", icon: Plug, href: "/settings/integrations" },
  { label: "アカウント", icon: Settings, href: "/settings/account" },
];

function NavContent({ onItemClick }: { onItemClick?: () => void }) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <Sparkles className="h-6 w-6 text-primary" />
        <span className="text-lg font-bold">Minimal AI</span>
      </div>
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            メイン
          </p>
          {mainNavItems.map((item) => (
            <Button
              key={item.href}
              variant={isActive(item.href) ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                isActive(item.href) && "bg-secondary font-medium"
              )}
              asChild
              onClick={onItemClick}
            >
              <Link href={item.href}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            </Button>
          ))}
        </div>
        <Separator className="my-4" />
        <div className="space-y-1">
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            設定
          </p>
          {settingsNavItems.map((item) => (
            <Button
              key={item.href}
              variant={isActive(item.href) ? "secondary" : "ghost"}
              className={cn(
                "w-full justify-start gap-3",
                isActive(item.href) && "bg-secondary font-medium"
              )}
              asChild
              onClick={onItemClick}
            >
              <Link href={item.href}>
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

export function SidebarNav() {
  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:border-r bg-background">
      <NavContent />
    </aside>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
          <span className="sr-only">メニューを開く</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <NavContent onItemClick={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}
