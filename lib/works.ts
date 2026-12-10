import { MOCK_WORKS } from "@/lib/mock-data";
import type { Work, WorkCompany } from "@/types/work";

export const WORKS_PAGE_SIZE = 5;

type GetWorksParams = {
    company: string;
    date: string;
    search: string;
    page: number;
};

type GetWorksResult = {
    items: Work[];
    total: number;
    page: number;
    totalPages: number;
};

function normalize(value: string) {
    return value.trim().toLocaleLowerCase();
}

//temporario: substituir pela chamada à API (busca e paginação no backend)
export async function getWorks({
    company, 
    date,
    search,
    page,
}: GetWorksParams): Promise<GetWorksResult> {
  const term = normalize(search);

  const filtered = MOCK_WORKS.filter((work) => {
    const matchesCompany = company === "all" || work.company.id === company;
    const matchesDate = date === "" || work.createdAt === date;

    const matchesSearch =
      term === "" ||
      normalize(work.code).includes(term) ||
      normalize(work.title).includes(term) ||
      normalize(work.company.name).includes(term);

    return matchesCompany && matchesDate && matchesSearch;
  });

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / WORKS_PAGE_SIZE));

  // NaN e Infinity caem na primeira página
  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);

  const start = (currentPage - 1) * WORKS_PAGE_SIZE;
  const end = start + WORKS_PAGE_SIZE;

  return {
    items: filtered.slice(start, end),
    total,
    page: currentPage,
    totalPages,
  };
}

// temporario: substituir pela lista de empresas de API
export async function getWorkCompanies(): Promise<WorkCompany[]> {
    const companies = new Map<string, WorkCompany>();

    for (const work of MOCK_WORKS) {
        companies.set(work.company.id, work.company);
    }

    return Array.from(companies.values());
}