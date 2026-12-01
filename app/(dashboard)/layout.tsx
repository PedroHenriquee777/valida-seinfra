import type { ReactNode } from "react";

import { MobileHeader } from "@/components/layout/mobile-header";
import { Sidebar } from "@/components/layout/sidebar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col animate-in fade-in duration-500 motion-reduce:animate-none lg:flex-row">
      <Sidebar />
      <MobileHeader />

      <div className="flex min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}