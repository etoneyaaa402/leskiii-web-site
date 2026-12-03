import Image from "next/image";
import Link from "next/link";
import type { DesignCase } from "@/data/cases";
import HorizontalScroll from "@/components/blocks/HorizontalScroll";

type CaseDetailsProps = {
  project: DesignCase;
  content: CaseTranslation;
  translations: CaseLabels;
};

type CaseTranslation = {
  title: string;
  category: string;
  description: string;

  goal: {
    name: string;
    description: string;
  };

  users: {
    name: string;
    description: string;
  };

  colorPalette: {
    name: string;
    description: string;
  };

  typography: {
    name: string;
    description: string;
  };

  icons: {
    name: string;
    description: string;
  };

  logo?: {
    name: string;
    description: string;
  };

  result: string;
};

type CaseLabels = {
  back: string;
  about: string;
  goal: string;
  audience: string;
  visualDirection: string;
  colorPalette: string;
  typography: string;
  icons: string;
  logo: string;
  finalDesigns: string;
};

export default function CaseDetails({
  project,
  content,
  translations: t,
}: CaseDetailsProps) {
  return (
    <main className="mx-auto max-w-6xl px-6 py-10 md:px-12">

      <Link
        href="/cases"
        className="group inline-flex items-center gap-2 text-base text-neutral-500 transition-colors duration-300 hover:text-black"
      >
        <Image
          src="/icons/LEFT-UP.svg"
          alt="arrow"
          width={20}
          height={20}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
        {t.back}
      </Link>

      <header className="md:mt-10 md:mb-10 mt-8 mb-6">
        <p className="mb-6 text-sm text-neutral-500">
          {content.category}
        </p>

        <h1 className="mb-2 text-4xl font-medium tracking-tight md:text-6xl">
          {content.title}
        </h1>

        <p className="max-w-2xl text-lg text-neutral-600 md:text-xl">
          {content.description}
        </p>
      </header>

      <div className="mb-20 overflow-hidden rounded-b-xl">
        <Image
          src={project.cover}
          alt={`${content.title} cover`}
          width={1600}
          height={900}
          priority
          className="h-auto w-full object-cover"
        />
      </div>

      <section className="mb-24">
        <h2 className="md:mb-10 mb-8 text-3xl font-medium md:text-4xl">
          {t.about}
        </h2>

        <div className="grid grid-cols-1 md:gap-12 gap-10 md:grid-cols-2">
          <div>
            <p className="md:mb-6 mb-4 text-sm text-neutral-500">
              {t.goal}
            </p>

            <h3 className="mb-2 text-2xl font-medium">
              {content.goal.name}
            </h3>

            <p className="leading-relaxed text-neutral-600">
              {content.goal.description}
            </p>
          </div>
          <div>
            <p className="md:mb-6 mb-4 text-sm text-neutral-500">
              {t.audience}
            </p>

            <h3 className="mb-2 text-2xl font-medium">
              {content.users.name}
            </h3>

            <p className="leading-relaxed text-neutral-600">
              {content.users.description}
            </p>
          </div>

        </div>
      </section>

      <section className="mb-24">
        <h2 className="text-3xl font-medium md:text-4xl">
          {t.visualDirection}
        </h2>
        <HorizontalScroll>


            {/* Color palette */}
            <div className="min-w-[85%] md:min-w-[calc(50%-20px)] snap-start">
              <p className="md:mb-6 mb-4 text-sm text-neutral-500">
                {t.colorPalette}
              </p>

              <h3 className="mb-2 text-2xl font-medium">
                {content.colorPalette.name}
              </h3>

              <p className="leading-relaxed text-neutral-600">
                {content.colorPalette.description}
            </p>

            <Image
              src={project.colorPalette.image.src}
              alt={project.colorPalette.image.alt}
              width={1600}
              height={1200}
              className="mt-1.5 h-auto w-full transition-transform duration-500 hover:scale-[1.02] rounded-b-2xl"
            />
            </div>

            {/* Typography */}
            <div className="min-w-[85%] md:min-w-[calc(50%-20px)] snap-start">
              <p className="md:mb-6 mb-4 text-sm text-neutral-500">
                {t.typography}
              </p>

              <h3 className="mb-2 text-2xl font-medium">
                {content.typography.name}
              </h3>

              <p className="leading-relaxed text-neutral-600">
                {content.typography.description}
              </p>

              <Image
                src={project.typography.image.src}
                alt={project.typography.image.alt}
                width={1600}
                height={1200}
                className="mt-1.5 h-auto w-full transition-transform duration-500 hover:scale-[1.02] rounded-b-2xl"
              />
            </div>

            {/*Icons*/}
            <div className="min-w-[85%] md:min-w-[calc(50%-20px)] snap-start">
              <p className="md:mb-6 mb-4 text-sm text-neutral-500">
                {t.icons}
              </p>

              <h3 className="mb-2 text-2xl font-medium">
                {content.icons.name}
              </h3>

              <p className="leading-relaxed text-neutral-600">
                {content.icons.description}
              </p>

              <Image
                src={project.icons.image.src}
                alt={project.icons.image.alt}
                width={1500}
                height={850}
                className="mt-1.5 h-auto w-full transition-transform duration-500 hover:scale-[1.02] rounded-b-2xl"
              />
          </div>

          {project.logo && typeof content.logo === 'object' && (
            <div className="min-w-[85%] md:min-w-[calc(50%-20px)] snap-start">
              <p className="md:mb-6 mb-4 text-sm text-neutral-500">
                {t.logo}
              </p>

              <h3 className="mb-2 text-2xl font-medium">
                {content.logo.name}
              </h3>

              <p className="leading-relaxed text-neutral-600">
                {content.logo.description}
              </p>

              <Image
                src={project.logo.image.src}
                alt={project.logo.image.alt}
                width={1500}
                height={850}
                className="mt-1.5 h-auto w-full transition-transform duration-500 hover:scale-[1.02] rounded-b-2xl"
              />
          </div>
          )}
        </HorizontalScroll>


      </section>

      <section className="md:mb-20 mb-10">
        <h2 className="mb-10 text-3xl font-medium md:text-4xl">
          {t.finalDesigns}
        </h2>

        <p className="leading-relaxed text-neutral-600 mb-5">
          {content.result}
        </p>
        
        <div className="
          flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide
          pb-4
          md:grid md:grid-cols-2 md:gap-6 md:overflow-visible
        ">
          {project.images.map((image, index) => (
            <figure
              key={image.src}
              className="
                w-[85%] shrink-0 snap-center
                overflow-hidden rounded-xl
                md:w-full
              "
            >
              <div className="w-full aspect-[4/3] overflow-hidden rounded-t-lg">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1600}
                  height={1200}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <figcaption className="mt-3 text-sm text-neutral-500">
                {String(index + 1).padStart(2, "0")}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
