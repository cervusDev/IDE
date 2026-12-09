import React, { Suspense } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { BackButton } from "@/components/ui/back-button"; // Ajuste o import conforme o caminho do seu projeto

export default function DashboardHomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col lg:flex-row min-h-dvh w-full bg-[var(--background)] text-zinc-900 relative overflow-x-clip">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>
      {/* O Suspense isola o uso de usePathname() e evita o erro de prerendering */}
      <Suspense fallback={null}>
        <BackButton />
      </Suspense>

      <main className="flex-1 min-w-0 px-4 py-5 sm:px-6 sm:py-6 lg:px-8 overflow-x-clip">
        <div className="w-full max-w-7xl mx-auto min-w-0">
          {children}
        </div>
      </main>
    </div>
  );
}