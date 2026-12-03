import type { Metadata } from "next";

import { PendingAnalyses } from "@/components/dashboard/pending-analyses";
import { StatCard } from "@/components/dashboard/stat-card";
import { MOCK_PENDING_ANALYSES, MOCK_STATS } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Início | ValidaSEINFRA",
};

export default function HomePage() {
  return (
    <main className="w-full flex-1 bg-background px-4 py-6 sm:px-8 sm:py-8">
      <h1 className="text-2xl font-bold text-primary">Início</h1>

      <section
        aria-label="Resumo"
        className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4"
      >
        {MOCK_STATS.map(({ id, ...stat }) => (
          <StatCard key={id} {...stat} />
        ))}
      </section>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-primary">
          Minhas análises pendentes
        </h2>

        <div className="mt-4">
          <PendingAnalyses items={MOCK_PENDING_ANALYSES} />
        </div>
      </section>
    </main>
  );
}