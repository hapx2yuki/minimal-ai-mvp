"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info } from "lucide-react";

export function DemoBanner() {
  return (
    <Alert className="rounded-none border-x-0 border-t-0 bg-primary/5 py-2">
      <Info className="h-4 w-4" />
      <AlertDescription className="text-sm">
        これはデモバージョンです。データはサンプルデータを使用しています。
      </AlertDescription>
    </Alert>
  );
}
