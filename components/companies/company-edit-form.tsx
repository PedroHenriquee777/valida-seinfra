"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronLeft } from "lucide-react";
import { Controller, useForm } from "react-hook-form";

import { CompanyField } from "@/components/companies/company-field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { DialogTitle } from "@/components/ui/dialog";
import { formatCnpj, formatDate, formatPhone } from "@/lib/formatters";
import { createCompanySchema, type CompanyFormData } from "@/schemas/company.schema";
import type { Company } from "@/types/company";

type CompanyEditFormProps = {
  company: Company;
  onBack: () => void;
  onSaved: () => void;
};

export function CompanyEditForm({ company, onBack, onSaved }: CompanyEditFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CompanyFormData>({
    resolver: zodResolver(createCompanySchema(company.cnpj)),
    defaultValues: {
      tradeName: company.tradeName,
      legalName: company.legalName,
      address: company.address,
      phone: formatPhone(company.phone),
      cnpj: formatCnpj(company.cnpj),
      email: company.email,
      active: company.status === "active",
    },
  });

  // temporario: enviar os dados para a API
  async function onSubmit() {
    onSaved();
  }

  return (
    <>
      <DialogTitle>{company.tradeName}</DialogTitle>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="mt-4 border-t border-card-border"
      >
        <CompanyField
          inline
          label="Razão social"
          error={errors.legalName?.message}
          {...register("legalName")}
        />
        <CompanyField
          inline
          label="Email"
          type="email"
          error={errors.email?.message}
          {...register("email")}
        />
        <CompanyField
          inline
          label="Endereço"
          error={errors.address?.message}
          {...register("address")}
        />
        <CompanyField
          inline
          label="Telefone"
          type="tel"
          inputMode="numeric"
          error={errors.phone?.message}
          {...register("phone", {
            onChange: (event) => {
              event.target.value = formatPhone(event.target.value);
            },
          })}
        />
        <CompanyField
          inline
          label="CNPJ"
          inputMode="numeric"
          error={errors.cnpj?.message}
          {...register("cnpj", {
            onChange: (event) => {
              event.target.value = formatCnpj(event.target.value);
            },
          })}
        />

        <p className="mt-3 text-sm text-muted-foreground">
          Cadastrada em {formatDate(company.createdAt)}
          {company.updatedAt && ` - Atualizado em ${formatDate(company.updatedAt)}`}
        </p>

        <label className="mt-3 flex w-fit cursor-pointer items-center gap-2 text-base font-bold text-foreground">
          Ativa
          <Controller
            control={control}
            name="active"
            render={({ field }) => (
              <Checkbox
                checked={field.value}
                onCheckedChange={field.onChange}
                className="size-5 cursor-pointer"
              />
            )}
          />
        </label>

        <div className="mt-4 flex justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="h-9 cursor-pointer rounded-sm border-[1.5px] border-blue-600 bg-card px-4 text-blue-600 hover:bg-blue-600/10 hover:text-blue-600"
          >
            <ChevronLeft aria-hidden />
            Voltar
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="h-9 cursor-pointer rounded-sm bg-blue-600 px-4 text-white hover:bg-blue-600/90"
          >
            Salvar
          </Button>
        </div>
      </form>
    </>
  );
}
