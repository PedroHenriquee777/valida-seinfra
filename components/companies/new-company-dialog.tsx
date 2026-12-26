"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { CompanyField } from "@/components/companies/company-field";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { formatCnpj, formatPhone } from "@/lib/formatters";
import { createCompanySchema, type CompanyFormData } from "@/schemas/company.schema";

const companySchema = createCompanySchema();

function NewCompanyForm({ onSaved }: { onSaved: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      tradeName: "",
      legalName: "",
      address: "",
      phone: "",
      cnpj: "",
      email: "",
      active: true,
    },
  });

  // temporario: enviar os dados para a API
  async function onSubmit() {
    onSaved();
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
      <CompanyField
        label="Nome"
        placeholder="Ex: Construtora Alfa"
        error={errors.tradeName?.message}
        {...register("tradeName")}
      />
      <CompanyField
        label="Razão Social"
        placeholder="Ex: Construtora Alfa LTDA"
        error={errors.legalName?.message}
        {...register("legalName")}
      />
      <CompanyField
        label="Endereço"
        placeholder="Ex: Rua Monsenhor Leitão"
        error={errors.address?.message}
        {...register("address")}
      />
      <CompanyField
        label="Telefone"
        type="tel"
        inputMode="numeric"
        placeholder="Ex: 88 9356-7385"
        error={errors.phone?.message}
        {...register("phone", {
          onChange: (event) => {
            event.target.value = formatPhone(event.target.value);
          },
        })}
      />
      <CompanyField
        label="CNPJ"
        inputMode="numeric"
        placeholder="Ex: 12.345.678/0001-90"
        error={errors.cnpj?.message}
        {...register("cnpj", {
          onChange: (event) => {
            event.target.value = formatCnpj(event.target.value);
          },
        })}
      />
      <CompanyField
        label="Email"
        type="email"
        placeholder="Ex: construtora@gmail.com"
        error={errors.email?.message}
        {...register("email")}
      />

      <div className="flex justify-between gap-3 px-4 pt-2">
        <DialogClose
          render={
            <Button
              type="button"
              className="h-9 cursor-pointer rounded-sm bg-destructive px-4 text-white hover:bg-destructive/90"
            />
          }
        >
          Cancelar
        </DialogClose>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-9 cursor-pointer rounded-sm bg-blue-600 px-4 text-white hover:bg-blue-600/90"
        >
          Salvar
        </Button>
      </div>
    </form>
  );
}

export function NewCompanyDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            className="h-9 cursor-pointer rounded-sm bg-blue-600 px-10 text-sm text-white hover:bg-blue-600/90"
          />
        }
      >
        Adicionar
      </DialogTrigger>

      <DialogContent className="max-w-sm">
        <DialogTitle>Nova empresa</DialogTitle>
        <NewCompanyForm onSaved={() => setIsOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
