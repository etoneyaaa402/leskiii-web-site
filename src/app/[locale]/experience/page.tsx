"use client";

import ExperienceGallery from "@/components/experience/ExperienceGallery"
import { useTranslations } from "next-intl"

export default function Experience() {
  const t = useTranslations('Experinece');
  
  return (
    <div >
      <section className="px-12 py-5 md:px-5 md:py-20 w-full border-b md:border-b-2 border-b-black">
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
      <ExperienceGallery />
    </div>
  )
}