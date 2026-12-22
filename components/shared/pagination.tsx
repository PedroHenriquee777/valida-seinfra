import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";

type PaginationProps = {
  page: number;
  totalPages: number;
  basePath: string;
  // filtros ativos, preservados ao trocar de página
  query: Record<string, string>;
};

function buildHref(basePath: string, query: Record<string, string>, page: number) {
  const params = new URLSearchParams(query);

  if (page > 1) {
    params.set("page", String(page));
  } else {
    params.delete("page");
  }

  const queryString = params.toString();
  return queryString ? `${basePath}?${queryString}` : basePath;
}

const ARROW_CLASS = "flex size-8 items-center justify-center rounded-sm text-gray-800";

// até esse total mostra todas as páginas; acima, abrevia com reticências (ex.: 1 2 3 ... 26)
const MAX_FULL_PAGES = 7;

type PageItem = number | "ellipsis";

function buildPageItems(page: number, totalPages: number): PageItem[] {
  if (totalPages <= MAX_FULL_PAGES) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  // primeira, última, a atual e suas vizinhas
  const visible = new Set([1, totalPages, page - 1, page, page + 1]);
  // perto do início/fim mostra 3 páginas seguidas, como no layout
  if (page <= 2) visible.add(3);
  if (page >= totalPages - 1) visible.add(totalPages - 2);

  const sorted = [...visible]
    .filter((item) => item >= 1 && item <= totalPages)
    .sort((a, b) => a - b);

  return sorted.flatMap((item, index) =>
    index > 0 && item - sorted[index - 1] > 1 ? (["ellipsis", item] as PageItem[]) : [item],
  );
}

export function Pagination({ page, totalPages, basePath, query }: PaginationProps) {
  const pages = buildPageItems(page, totalPages);

  return (
    <nav aria-label="Paginação" className="flex items-center gap-1">
      {page > 1 ? (
        <Link
          href={buildHref(basePath, query, page - 1)}
          aria-label="Página anterior"
          className={cn(ARROW_CLASS, "hover:bg-table-header")}
        >
          <ChevronLeft aria-hidden className="size-4" />
        </Link>
      ) : (
        <span aria-hidden className={cn(ARROW_CLASS, "opacity-40")}>
          <ChevronLeft className="size-4" />
        </span>
      )}

      {pages.map((item, index) =>
        item === "ellipsis" ? (
          <span key={`ellipsis-${index}`} aria-hidden className="px-1 text-sm text-gray-800">
            ...
          </span>
        ) : (
          <Link
            key={item}
            href={buildHref(basePath, query, item)}
            aria-current={item === page ? "page" : undefined}
            className={cn(
              "flex size-8 items-center justify-center rounded-sm text-sm text-gray-800 hover:bg-table-header",
              item === page && "font-bold text-blue-600",
            )}
          >
            {item}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link
          href={buildHref(basePath, query, page + 1)}
          aria-label="Próxima página"
          className={cn(ARROW_CLASS, "hover:bg-table-header")}
        >
          <ChevronRight aria-hidden className="size-4" />
        </Link>
      ) : (
        <span aria-hidden className={cn(ARROW_CLASS, "opacity-40")}>
          <ChevronRight className="size-4" />
        </span>
      )}
    </nav>
  );
}
