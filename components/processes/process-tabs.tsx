import Link from "next/link";

import { PROCESS_TAB_LABEL, PROCESS_TAB_QUERY, PROCESS_TABS } from "@/lib/processes";
import { cn } from "@/lib/utils";
import type { ProcessTab } from "@/types/process";

type ProcessTabsProps = {
    basePath: string;
    current: ProcessTab;
};

export function ProcessTabs({ basePath, current }: ProcessTabsProps) {
    return (
        <nav aria-label="Seções do processo" className="mt-4 flex gap-6">
            {PROCESS_TABS.map((tab) => {
                const isActive = tab === current;
                // a aba de documentos é a padrão e fica sem parâmetro na URL
                const href = tab === "documents" ? basePath : `${basePath}?tab=${PROCESS_TAB_QUERY[tab]}`;

                return (
                    <Link
                        key={tab}
                        href={href}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                            "border-b-2 px-1 pb-2 text-base font-semibold",
                            isActive
                                ? "border-blue-600 text-blue-600"
                                : "border-transparent text-gray-800 hover:text-blue-600",
                        )}
                    >
                        {PROCESS_TAB_LABEL[tab]}
                    </Link>
                );
            })}
        </nav>
    );
}
