"use client";
import { useTranslations } from "next-intl";
import TechBadge from "../blocks/TechBadge";

type Language = {
  lang: string;
};

type Domain = {
  domain: string;
};

type Skill = {
  skill: string;
};

type Nav = string[];

export default function AboutMe() {
  const t = useTranslations('About');

  const data = {
      nav: t.raw('nav') as Nav,
      education: t("education"),
      languages: t.raw("languages") as Language[],
      domains: t.raw("domains") as Domain[],
      skills: t.raw("skills") as Skill[],
    };
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 justify-items-start gap-10 md:gap-6 px-5 md:px-8 py-8 w-full">
  
      {/* Education */}
      <div className="flex flex-col items-start gap-4 md:gap-0">
        <p className="text-2xl md:text-4xl underline md:mb-5">
          <i>{data.nav[0]}</i>
        </p>
        <p className="text-base md:text-lg">
          {data.education}
        </p>
      </div>
  
      {/* Languages */}
      <div className="flex flex-col items-start gap-4 md:gap-0">
        <p className="text-2xl md:text-4xl underline md:mb-5">
          <i>{data.nav[1]}</i>
        </p>
        <div>
          {data.languages.map((language, index) => (
            <p key={index} className="text-base md:text-lg">
              {language.lang}
            </p>
          ))}
        </div>
      </div>
  
      {/* Domains */}
      <div className="flex flex-col items-start gap-4 md:gap-0">
        <p className="text-2xl md:text-4xl underline md:mb-5">
          <i>{data.nav[2]}</i>
        </p>
        <div className="flex flex-wrap">
          {data.domains.map((domain, index) => (
            <TechBadge key={index} text={domain.domain} />
          ))}
        </div>
      </div>
  
      {/* Skills */}
      <div className="flex flex-col items-start gap-4 md:gap-0">
        <p className="text-2xl md:text-4xl underline md:mb-5">
          <i>{data.nav[3]}</i>
        </p>
        <div className="flex flex-wrap">
          {data.skills.map((s, index) => (
            <TechBadge key={index} text={s.skill} />
          ))}
        </div>
      </div>
  
    </div>
  );
}