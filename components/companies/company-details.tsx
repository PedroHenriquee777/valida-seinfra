import { ChevronLeft } from "lucide-react";

import { CompanyStatusBadge } from "@/components/companies/company-status-badge";
import { Button } from "@/components/ui/button";
import { DialogClose, DialogTitle } from "@/components/ui/dialog";
import { formatCnpj, formatDate, formatPhone } from "@/lib/formatters";
import type { Company } from "@/types/company";

type CompanyDetailsProps = {
  company: Company;
  onEdit: () => void;
};

export function CompanyDetails({ company, onEdit }: CompanyDetailsProps) {
  const rows = [
    { label: "Razão social", value: company.legalName },
    { label: "Email", value: company.email },
    { label: "Endereço", value: company.address },
    { label: "Telefone", value: formatPhone(company.phone) },
    { label: "CNPJ", value: formatCnpj(company.cnpj) },
  ];

  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <DialogTitle>{company.tradeName}</DialogTitle>
        <CompanyStatusBadge status={company.status} />
      </div>

      <dl className="mt-4 divide-y divide-card-border border-y border-card-border">
        {rows.map(({ label, value }) => (
          <div key={label} className="flex flex-wrap items-center justify-between gap-x-4 py-3">
            <dt className="text-base font-bold text-foreground">{label}</dt>
            <dd className="min-w-0 text-sm break-words text-gray-800">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-3 text-sm text-muted-foreground">
        Cadastrada em {formatDate(company.createdAt)}
        {company.updatedAt && ` - Atualizado em ${formatDate(company.updatedAt)}`}
      </p>

      <div className="mt-4 flex justify-between gap-3">
        <DialogClose
          render={
            <Button
              type="button"
              variant="outline"
              className="h-9 cursor-pointer rounded-sm border-[1.5px] border-blue-600 bg-card px-4 text-blue-600 hover:bg-blue-600/10 hover:text-blue-600"
            />
          }
        >
          <ChevronLeft aria-hidden />
          Voltar
        </DialogClose>

        <Button
          type="button"
          onClick={onEdit}
          className="h-9 cursor-pointer rounded-sm bg-blue-600 px-4 text-white hover:bg-blue-600/90"
        >
          Editar
        </Button>
      </div>
    </>
  );
}
