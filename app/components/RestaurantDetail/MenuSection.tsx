import Image from "next/image";
import type { Restaurant } from "@/data/restaurant";

type Props = {
  sections: NonNullable<Restaurant["sections"]>;
};

export default function MenuSection({ sections }: Props) {
  if (sections.length === 0) return null;

  return (
    <section className="mt-20">
      <h2 className="mb-16 text-center font-serif text-2xl tracking-widest text-[#a47759] md:text-3xl">
        RECOMMENDED MENU
      </h2>

      <div className="space-y-24">
        {sections.map((section, index) => (
          <section
            key={section.heading}
            id={`section-${index}`}
            className="scroll-mt-10"
          >
            <div className="mb-9">
              <p className="mb-3 text-[10px] tracking-[0.3em] text-[#a47759]">
                MENU 0{index + 1}
              </p>

              <h3 className="border-b border-[#e5ded5] pb-5 font-serif text-2xl font-medium leading-relaxed tracking-wide text-[#292722] md:text-3xl">
                {section.heading}
              </h3>
            </div>

            <div
              className={`grid items-center gap-8 md:grid-cols-2 md:gap-12 ${
                index % 2 === 1 ? "md:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="space-y-6">
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p
                    key={paragraphIndex}
                    className="text-sm leading-9 text-[#666159]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.image && (
                <figure>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#eeeae3]">
                    <Image
                      src={section.image}
                      alt={section.imageCaption ?? section.heading}
                      fill
                      sizes="(max-width: 768px) 100vw, 448px"
                      className="object-cover"
                    />
                  </div>

                  {section.imageCaption && (
                    <figcaption className="mt-4 text-center text-xs tracking-wider text-[#999188]">
                      {section.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}