"use client";

import { SlidersHorizontal } from "lucide-react";
import { useId, useState, type ReactNode } from "react";

import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

type CollapsibleFiltersProps = {
    children: ReactNode;
    // posiciona o botão no layout de cada tela
    buttonClassName?: string;
};

export function CollapsibleFilters({ children, buttonClassName }: CollapsibleFiltersProps) {
    const [isOpen, setIsOpen] = useState(false);
    const panelId = useId();

    return (
        <>
            <Button
                type="button"
                variant="outline"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setIsOpen((open) => !open)}
                className={cn(
                    "h-9 w-full cursor-pointer rounded-sm border-input bg-card text-gray-800 md:hidden",
                    buttonClassName,
                )}
            >
                <SlidersHorizontal aria-hidden />
                Filtros
            </Button>

            {/* "contents" mantém os campos no layout da tela; no desktop ficam sempre visíveis */}
            <div id={panelId} className={cn(isOpen ? "contents" : "hidden", "md:contents")}>
                {children}
            </div>
        </>
    );
}
