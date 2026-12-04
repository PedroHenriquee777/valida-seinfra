import { onlyDigits } from "@/lib/formatters";
import { MOCK_COMPANIES } from "@/lib/mock-data";
import type { Company, CompanyStatus } from "@/types/company";

export const COMPANIES_PAGE_SIZE = 5;

export type CompanyStatusFilter = CompanyStatus | "all";

type GetCompaniesParams = {
  search: string;
  status: CompanyStatusFilter;
  page: number;
};

type GetCompaniesResult = {
  items: Company[];
  total: number;
  page: number;
  totalPages: number;
};

// temporario: substituir pela chamada à API (busca e paginação no backend)
export async function getCompanies({
  search,
  status,
  page,
}: GetCompaniesParams): Promise<GetCompaniesResult> {
  const term = search.trim().toLowerCase();
  const digits = onlyDigits(term);

  const filtered = MOCK_COMPANIES.filter((company) => {
    const matchesStatus = status === "all" || company.status === status;

    const matchesSearch =
      term === "" ||
      company.legalName.toLowerCase().includes(term) ||
      company.tradeName.toLowerCase().includes(term) ||
      (digits !== "" && company.cnpj.includes(digits));

    return matchesStatus && matchesSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / COMPANIES_PAGE_SIZE));
  const currentPage = Math.min(Math.max(Math.floor(page), 1), totalPages);
  const start = (currentPage - 1) * COMPANIES_PAGE_SIZE;

  return {
    items: filtered.slice(start, start + COMPANIES_PAGE_SIZE),
    total: filtered.length,
    page: currentPage,
    totalPages,
  };
}
