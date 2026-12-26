import { z } from "zod";

import { onlyDigits } from "@/lib/formatters";
import { isValidCnpj } from "@/lib/validators";

const requiredText = (message: string) => z.string().trim().min(1, message);

export function createCompanySchema(currentCnpj?: string) {
  return z.object({
    tradeName: requiredText("Informe o nome"),
    legalName: requiredText("Informe a razão social"),
    address: requiredText("Informe o endereço"),
    phone: requiredText("Informe o telefone").refine(
      (value) => [10, 11].includes(onlyDigits(value).length),
      "Telefone inválido",
    ),
    cnpj: requiredText("Informe o CNPJ").refine(
      (value) => onlyDigits(value) === currentCnpj || isValidCnpj(value),
      "CNPJ inválido",
    ),
    email: requiredText("Informe o e-mail").refine(
      (value) => z.email().safeParse(value).success,
      "E-mail inválido",
    ),
    active: z.boolean(),
  });
}

export type CompanyFormData = z.infer<ReturnType<typeof createCompanySchema>>;
