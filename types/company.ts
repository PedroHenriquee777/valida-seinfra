export type CompanyStatus = "active" | "inactive";

export type Company = {
  id: string;
  legalName: string;
  tradeName: string;
  cnpj: string;
  worksCount: number;
  status: CompanyStatus;
};