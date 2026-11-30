"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/contexts/auth";

export function Sidebar() {
  const { user, logout } = useAuthStore();
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);

  const isSidebarOpen = openForPathname === pathname;

  const navigation = [
    { name: "Visão Geral", href: "/painel_controle" },
    {
      name: "Form. socioassistencial",
      href: "/painel_controle/formulario_psicossocial",
    },
  ];

  function openSidebar() {
    setOpenForPathname(pathname);
  }

  function closeSidebar() {
    setOpenForPathname(null);
  }

  // Fecha com Escape e trava o scroll do body quando aberto no mobile
  useEffect(() => {
    if (!isSidebarOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSidebar();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSidebarOpen]);

  function handleLogout() {
    closeSidebar();
    logout?.();
    queryClient.clear();
    router.replace("/");
    router.refresh();
  }

  const userInitials = user?.name
    ? user.name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase())
        .join("")
    : "US";

  return (
    <>
      {/* Overlay para Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={closeSidebar}
          aria-hidden="true"
        />
      )}

      {/* Header Mobile para abrir a Sidebar */}
      <header className="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-4 sm:px-6 lg:hidden shadow-sm">
        <Link href="/painel_controle" className="flex items-center">
          <Image
            className="h-9 w-auto object-contain"
            src="/logo.png"
            alt="IDE logo"
            width={100}
            height={40}
            priority
          />
        </Link>
        <button
          type="button"
          onClick={openSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 text-zinc-700 hover:bg-zinc-100 active:bg-zinc-200/70 transition-colors cursor-pointer"
          aria-label="Abrir menu"
          aria-expanded={isSidebarOpen}
        >
          ☰
        </button>
      </header>

      {/* Sidebar Lateral */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-72 max-w-[85vw] shrink-0 flex-col justify-between overflow-y-auto border-r border-zinc-200 bg-white p-5 sm:p-6 transition-transform duration-200 ease-in-out lg:sticky lg:top-0 lg:w-64 lg:max-w-none lg:translate-x-0 shadow-lg lg:shadow-sm ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col gap-6 sm:gap-8">
          {/* Header da Sidebar */}
          <div className="flex items-center justify-between">
            <Link
              href="/painel_controle"
              onClick={closeSidebar}
              className="flex items-center gap-2"
            >
              <Image
                className="h-14 sm:h-20 w-auto object-contain"
                src="/logo.png"
                alt="IDE logo"
                width={100}
                height={40}
                priority
              />
            </Link>
            <button
              type="button"
              onClick={closeSidebar}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 active:bg-zinc-200/70 lg:hidden cursor-pointer"
              aria-label="Fechar menu"
            >
              ✕
            </button>
          </div>

          {/* Menus de Navegação */}
          <nav className="flex flex-col gap-1" aria-label="Menu principal">
            <span className="px-3 text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Menu Principal
            </span>
            <div className="mt-2 flex flex-col gap-1.5">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={closeSidebar}
                    className={`flex min-h-11 items-center rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#F2CD00] text-zinc-900 font-semibold shadow-sm"
                        : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-4 border-t border-zinc-200 pt-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold text-zinc-800 border border-zinc-200">
              {userInitials}
            </div>
            <div className="flex flex-col text-left min-w-0">
              <span className="truncate text-sm font-medium text-zinc-900">
                {user?.name || "Usuário"}
              </span>
              <span className="truncate text-xs text-zinc-500">
                {user?.email}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex h-10 w-full items-center justify-center rounded-xl border border-[#D72685] text-xs font-semibold text-[#D72685] transition-colors hover:bg-[#D72685]/5 active:bg-[#D72685]/10 cursor-pointer"
          >
            Sair
          </button>
        </div>
      </aside>
    </>
  );
}