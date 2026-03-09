"use client";

import { useState } from "react";
import { Sidebar } from "@/components/sidebar";
import { HeaderToolbar } from "@/components/header-toolbar";
import { FooterToolbar } from "@/components/footer-toolbar";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <Sidebar className="hidden md:flex" />

      {/* Mobile sidebar overlay */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div
            className="flex-1 bg-black/40"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          <Sidebar className="relative z-50 h-full w-64 shadow-lg" />
        </div>
      )}

      <div
        className={cn(
          "flex min-h-screen flex-1 flex-col bg-background",
          "pb-16 md:pb-0",
        )}
      >
        {/* Header only on desktop/tablet */}
        <div className="hidden md:block">
          <HeaderToolbar />
        </div>

        <main className="flex-1 px-4 py-4 md:px-6 md:py-6">{children}</main>

        {/* Footer toolbar only on mobile */}
        <FooterToolbar
          onToggleSidebar={() =>
            setIsMobileSidebarOpen((open) => !open)
          }
        />
      </div>
    </div>
  );
}

