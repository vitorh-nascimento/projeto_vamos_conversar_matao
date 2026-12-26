import React from "react";
import { Inbox, TriangleAlert } from "lucide-react";

export function SemDados({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-[#333333] bg-[#121212] px-6 py-12 text-center">
      <Inbox className="w-8 h-8 text-zinc-500" aria-hidden="true" />
      <p className="font-display text-xl font-bold uppercase text-white">Sem dados no momento</p>
      <p className="max-w-md text-sm text-zinc-400">{children}</p>
    </div>
  );
}

export function AvisoExemplo() {
  return (
    <p className="mb-6 flex items-center gap-2 rounded-lg border border-amber-500/50 bg-amber-950/40 px-4 py-3 text-sm text-amber-200">
      <TriangleAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
      Conteúdo de exemplo, visível apenas em desenvolvimento.
    </p>
  );
}
