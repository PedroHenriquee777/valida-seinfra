import {
    AlarmClock,
    Building2,
    ChartColumn,
    CircleUserRound,
    Construction,
    House,
    PencilRuler,
    ShieldCheck,
    type LucideIcon,
}   from "lucide-react";

import type { User } from "@/types/user"

type NavItem = {
    label: string;
    href: string;
    icon: LucideIcon;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Início", href: "/dashboard", icon: House },
  { label: "Empresas", href: "/empresas", icon: Building2 },
  { label: "Obras", href: "/obras", icon: Construction },
  { label: "Medições", href: "/medicoes", icon: PencilRuler },
  { label: "Pendências", href: "/pendencias", icon: AlarmClock },
  { label: "Usuários", href: "/usuarios", icon: CircleUserRound },
  { label: "Auditoria", href: "/auditoria", icon: ShieldCheck },
  { label: "Relatórios", href: "/relatorios", icon: ChartColumn },
];

// temporario: trocar pelos dados do usuario autenticado
export const MOCK_USER: User = {
    name: "Paulo Chaves",
    department: "Setor 1",
    role: "Administrador",
};