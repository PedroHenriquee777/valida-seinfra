import type { Metadata } from "next";

import { Breadcrumb } from "@/components/shared/breadcrumb";
import { ReportsTable } from "@/components/reports/reports-table";
import { ReportTypeCards } from "@/components/reports/report-type-cards";
import { getReports } from "@/lib/reports";

export const metadata: Metadata = {
  title: "Relatórios | ValidaSEINFRA",
};

export default async function ReportsPage() {
  const reports = await getReports();

  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <Breadcrumb current="Relatórios" />

      <h1 className="mt-1 text-2xl font-bold text-primary">Relatórios</h1>

      <div className="mt-4">
        <ReportTypeCards />
      </div>

      <div className="mt-4">
        <ReportsTable items={reports} />
      </div>
    </main>
  );
}
