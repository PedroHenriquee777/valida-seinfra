import Link from "next/link";

type BreadcrumbProps = {
  // nome da página atual, exibido depois de "Início"
  current: string;
};

export function Breadcrumb({ current }: BreadcrumbProps) {
  return (
    <nav aria-label="Você está aqui" className="flex items-center gap-1 text-xs">
      <Link href="/inicio" className="font-semibold text-gray-800 hover:underline">
        Início
      </Link>
      <span aria-hidden className="text-muted-foreground">&gt;</span>
      <span aria-current="page" className="text-blue-600 underline">
        {current}
      </span>
    </nav>
  );
}
