import { SidebarBrand } from "@/components/layout/sidebar-brand";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { SidebarUser } from "@/components/layout/sidebar-user";
import { MOCK_USER } from "@/lib/constants";

type SidebarContentProps = {
    onNavigate?: () => void;
};

export function SidebarContent({ onNavigate }: SidebarContentProps) {
    return (
        <div className="flex h-full flex-col bg-sidebar">
            <div className="flex h-22 shrink-0 items-center px-6">
                <SidebarBrand/>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto">
                <SidebarNav onNavigate={onNavigate}/>
            </div>

            <SidebarUser user={MOCK_USER}/>
        </div>
    );
}