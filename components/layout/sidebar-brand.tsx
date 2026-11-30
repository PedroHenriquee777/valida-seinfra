import Image from "next/image";

export function SidebarBrand() {
    return (
        <div className="flex items-center gap 2.5">
            <Image
                src="/assets/images/logo.png"
                alt="Logo do ValidaSEINFRA"
                width={36}
                height={36}
                priority
                className="size-9 shrink-0 object-contain"
            />
            <span className="text-xl font-bold text-white">ValidaSEINFRA</span>
        </div>
    );
}