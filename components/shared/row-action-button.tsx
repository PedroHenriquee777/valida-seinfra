import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type RowActionButtonProps = {
    icon: LucideIcon;
    title: string;
    label: string;
};

export function RowActionButton({ icon: Icon, title, label }: RowActionButtonProps) {
    return (
        <Button
            type="button"
            variant="outline"
            size="icon"
            title={title}
            aria-label={label}
            className="h-8 w-11 cursor-pointer rounded-sm border-[1.5px] border-blue-600 bg-card text-blue-600 hover:bg-blue-600/10 hover:text-blue-600"
        >
            <Icon aria-hidden className="size-5"/>
        </Button>
    )
}