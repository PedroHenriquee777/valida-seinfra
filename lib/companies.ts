import { normalizeText, onlyDigits } from "@/lib/formatters";
import { MOCK_COMPANIES } from "@/lib/mock-data";
import type { Company, CompanyStatus } from "@/types/company";
import type { WorkCompany } from "@/types/work";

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
  const term = normalizeText(search);
  const digits = onlyDigits(term);

  const filtered = MOCK_COMPANIES.filter((company) => {
    const matchesStatus = status === "all" || company.status === status;

    const matchesSearch =
      term === "" ||
      normalizeText(company.legalName).includes(term) ||
      normalizeText(company.tradeName).includes(term) ||
      (digits !== "" && onlyDigits(company.cnpj).includes(digits));

    return matchesStatus && matchesSearch;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / COMPANIES_PAGE_SIZE));

  // NaN e Infinity caem na primeira página
  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

  const start = (currentPage - 1) * COMPANIES_PAGE_SIZE;
  const end = start + COMPANIES_PAGE_SIZE;

  return {
    items: filtered.slice(start, end),
    total,
    page: currentPage,
    totalPages,
  };
}

// temporario: substituir pelo endpoint de empresas da API
export async function getCompanyOptions(): Promise<WorkCompany[]> {
  return MOCK_COMPANIES.map(({ id, tradeName}) => ({ id, name: tradeName}));
}