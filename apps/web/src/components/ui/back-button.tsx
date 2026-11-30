'use client'

import { ArrowLeft } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";

export function BackButton() {
  const router = useRouter();
  const pathname = usePathname();

  const isHomePage = pathname === "/painel_controle" || pathname === "/painel_controle/";

  if (isHomePage) return null;

  return (
    <button
      type="button"
      onClick={() => router.back()}
      title="Voltar à página anterior"
      aria-label="Voltar à página anterior"
      className="fixed top-[4.75rem] left-4 lg:top-6 lg:left-[calc(16rem+1.5rem)] z-30 inline-flex items-center justify-center min-h-10 sm:min-h-0 gap-2 px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-zinc-700 bg-white/95 hover:bg-zinc-100 active:bg-zinc-200/70 border border-zinc-200 rounded-xl transition-all duration-200 shadow-md backdrop-blur-md active:scale-[0.97] group cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:-translate-x-1 text-[#307FE2]" />
      <span className="hidden sm:inline whitespace-nowrap">Voltar</span>
    </button>
  );
}