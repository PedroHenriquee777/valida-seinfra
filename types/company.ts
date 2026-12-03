export type CompanyStatus = "active" | "inactive";

export type Company = {
  id: string;
  legalName: string;
  tradeName: string;
  // somente dígitos (14 números), formatar na exibição
  cnpj: string;
  worksCount: number;
  status: CompanyStatus;
};