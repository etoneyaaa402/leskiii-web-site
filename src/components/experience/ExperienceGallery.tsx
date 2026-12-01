
"use client";

import { useState } from "react";
import ExperienceItem from "./ExperienceItem";
import { experience } from "@/data/experience";
import Link from "next/link";
import { useTranslations } from "next-intl";

type ExperienceItemData = (typeof experience)[number] & {
  title: string;
  role: string;
};

export default function ExperienceGallery() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const t = useTranslations("Experience");

  return (
    <section
      className="grid grid-cols-1 md:grid-cols-2 md:gap-6 mx-auto my-8 px-12"
      onMouseLeave={() => setActiveId(null)}
    >
      {experience.map((exp) => {
        const isActive = activeId === exp.id;
        const hasActive = activeId !== null;

        const content = t.raw(exp.id);

        const translatedExperience: ExperienceItemData = {
          ...exp,
          title: content.title,
          role: content.role,
        };

        return (
          <Link
            href={`/experience/${exp.id}`}
            key={exp.id}
            prefetch={false}
            onMouseEnter={() => setActiveId(exp.id)}
            className={`
              min-w-0 rounded-xl
              transition-all duration-500 ease-in-out
              ${isActive ? "scale-[1.02]" : ""}
              ${hasActive && !isActive ? "scale-[0.97]" : ""}
            `}
          >
            <ExperienceItem experience={translatedExperience} />
          </Link>
        );
      })}
    </section>
  );
}


git @github.com: etoneyaaa402 / leskiii - web - site.git

ssh - keygen - t ed25519 - C "lisionok402@yandex.ru"

yeZEr7ToKpX1adWlNMCyoXZS6Zclr/k8fUOIYHjPY5Q lisionok402@yandex.ru