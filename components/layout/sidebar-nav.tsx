"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

type SidebarNavProps = {
    onNavigate?: () => void;
};

function isActiveRoute(pathname: string, href: string) {
  // a rota raiz só fica ativa quando o caminho é exatamente "/"
  if (href === "/") return pathname === "/";

  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SidebarNav({ onNavigate }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Menu principal">
      <ul>
        {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive = isActiveRoute(pathname, href);

          return (
            <li key={href}>
              <Link
                href={href}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex h-12 items-center gap-3 px-6 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                  isActive &&
                    "bg-sidebar-accent font-semibold text-sidebar-accent-foreground hover:bg-sidebar-accent",
                )}
              >
                <Icon aria-hidden="true" className="size-[18px] shrink-0" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}