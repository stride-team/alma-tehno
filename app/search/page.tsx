import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchResults } from "@/components/search/SearchResults";
import { RingLoader } from "@/components/ui/Logo";

export const metadata: Metadata = {
  title: "Поиск по каталогу",
  description: "Поиск бытовой техники в каталоге Alma Техно по названию, бренду, модели и артикулу.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="grid min-h-[50vh] place-items-center">
          <RingLoader className="size-12" />
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
