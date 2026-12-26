export type CompanyStatus = "active" | "inactive";

export type Company = {
  id: string;
  legalName: string;
  tradeName: string;
  cnpj: string;
  email: string;
  address: string;
  phone: string;
  createdAt: string;
  updatedAt?: string;
  worksCount: number;
  status: CompanyStatus;
};