
import { notFound } from "next/navigation";
import CaseDetails from "@/components/cases/CaseDetails";
import { cases } from "@/data/cases";
import { getTranslations } from "next-intl/server";

type CaseContentProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CaseContent({
  params,
}: CaseContentProps) {
  const { slug } = await params;

  const project = cases.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  const t = await getTranslations("CaseDetails");

  const content = t.raw(slug);

  if (!content) {
    notFound();
  }

  return (
    <CaseDetails
      project={project}
      content={content}
      translations={{
        back: t("back"),
        about: t("about"),
        goal: t("goal"),
        audience: t("audience"),
        visualDirection: t("visualDirection"),
        colorPalette: t("colorPalette"),
        typography: t("typography"),
        icons: t("icons"),
        logo: t("logo"),
        finalDesigns: t("finalDesigns"),
      }}
    />
  );
}
