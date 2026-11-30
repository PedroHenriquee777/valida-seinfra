"use client";

import { CircleUserRound, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import type { User } from "@/types/user";

type SidebarUserProps = {
    user: User;
};

export function SidebarUser({ user }: SidebarUserProps) {
    const router = useRouter();

    function handleLogout() {
        // temporario: encerrar a sessao aqui quando houver autenticação
        router.replace("/login");
    }

    return (
        <div className="border-t border-sidebar-border p-5">
            <div className="flex items-center gap-2">
                <CircleUserRound aria-hidden="true" className="size-9 shrink-0 text-white" />

                <div className="min-w-0 leading-tight">
                    <p className="truncate texte-base font-bold text-white">{user.name}</p>
                    <p className="truncate text-sm font-semibold text-sidebar-foreground">
                        {user.department}
                    </p>
                    <ul className="list-inside list-disc pl-1 text-xs font-semibold text-sidebar-foreground">
                        <li>{user.role}</li>
                    </ul>
                </div>
            </div>

            <Button
                type="button"
                onClick={handleLogout}
                className="mt-5 h-9 cursor-pointer gap-2 rounded-md     bg-destructive px-3 text-white hover:bg-destructive/85"
            >
                <LogOut aria-hidden="true" className="size-5" />
                Sair
            </Button>
        </div>
    );
}