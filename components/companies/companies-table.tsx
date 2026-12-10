import { Building2 } from "lucide-react";

import { CompanyStatusBadge } from "@/components/companies/company-status-badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatCnpj } from "@/lib/formatters";
import { cn } from "@/lib/utils";
import type { Company } from "@/types/company";

type CompaniesTableProps = {
  items: Company[];
};

const HEAD_CLASS = "h-12 px-4 text-center font-semibold whitespace-normal text-gray-800";
const CELL_CLASS = "h-12 px-4 text-center whitespace-normal";

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-card-border bg-card px-4 py-12 text-center">
      <Building2 aria-hidden className="size-10 text-muted-foreground" />
      <p className="font-bold text-primary">Nenhuma empresa encontrada</p>
      <p className="text-sm text-muted-foreground">
        Tente buscar por outro nome ou CNPJ, ou altere o filtro de status.
      </p>
    </div>
  );
}

const TITLE_ID = "companies-list-title";

export function CompaniesTable({ items }: CompaniesTableProps) {
  const hasItems = items.length > 0;

  return (
    <section
      aria-labelledby={TITLE_ID}
      className={cn(
        hasItems &&
          "md:overflow-hidden md:rounded-lg md:border md:border-card-border md:bg-card",
      )}
    >
      <h2
        id={TITLE_ID}
        className={cn(
          "mb-3 text-base font-bold text-gray-800",
          hasItems && "md:mb-0 md:px-4 md:pt-4",
        )}
      >
        Lista de empresas
      </h2>

      {hasItems ? (
        <>
          <div className="hidden md:block">
            <Table aria-labelledby={TITLE_ID}>
              <TableHeader>
                <TableRow className="border-row-divider hover:bg-transparent">
                  <TableHead className={HEAD_CLASS}>Razão Social</TableHead>
                  <TableHead className={HEAD_CLASS}>Nome fantasia</TableHead>
                  <TableHead className={HEAD_CLASS}>CNPJ</TableHead>
                  <TableHead className={HEAD_CLASS}>Obras</TableHead>
                  <TableHead className={HEAD_CLASS}>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {items.map((company) => (
                  <TableRow
                    key={company.id}
                    className="border-row-divider hover:bg-table-header/50"
                  >
                    <TableCell
                      className={cn(
                        CELL_CLASS,
                        "cursor-pointer font-bold break-words text-primary",
                      )}
                    >
                      {company.legalName}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {company.tradeName}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "font-bold text-foreground")}>
                      {formatCnpj(company.cnpj)}
                    </TableCell>
                    <TableCell className={cn(CELL_CLASS, "text-gray-800")}>
                      {company.worksCount}
                    </TableCell>
                    <TableCell className={CELL_CLASS}>
                      <CompanyStatusBadge status={company.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <ul className="space-y-3 md:hidden">
            {items.map((company) => (
              <li
                key={company.id}
                className="rounded-lg border border-card-border bg-card p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 cursor-pointer font-bold break-words text-primary">
                    {company.legalName}
                  </p>
                  <CompanyStatusBadge status={company.status} />
                </div>

                <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
                  <dt className="text-muted-foreground">Nome fantasia</dt>
                  <dd className="text-gray-800">{company.tradeName}</dd>

                  <dt className="text-muted-foreground">CNPJ</dt>
                  <dd className="text-foreground">{formatCnpj(company.cnpj)}</dd>

                  <dt className="text-muted-foreground">Obras</dt>
                  <dd className="text-gray-800">{company.worksCount}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <EmptyState />
      )}
    </section>
  );
}
