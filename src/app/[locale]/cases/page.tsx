"use client";

import CaseGallery from "@/components/cases/CaseGallery";
import { useTranslations } from "next-intl";

export default function CasesPage() {
  const t = useTranslations('Cases');
  
  return (
    <main>
      <section className="px-12 py-5 md:px-5 md:py-20 w-full">
        <p className="mb-2 md:mb-6 text-sm tracking-widest text-neutral-500">
          {t('thumbnail')}
        </p>
      
        <h1 className="max-w-4xl text-4xl tracking-tight md:text-6xl lg:text-7xl">
          {t('maint')} <i className="underline decoretion-1 md-decoration-4">{t('maini')}</i>
        </h1>
      
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-neutral-600 md:text-lg">
          {t('description')}
        </p>
      </section>

      <CaseGallery />
    </main>
  );
}