import type { Restaurant } from "@/data/restaurant";

type Props = {
  sections: NonNullable<Restaurant["sections"]>;
};

export default function RestaurantContents({ sections }: Props) {
  if (sections.length === 0) return null;

  return (
    <section className="mt-16 border border-[#e5ded5] bg-white px-7 py-10 md:px-12">
      <h2 className="mb-8 text-center font-serif text-2xl tracking-widest text-[#a47759]">
        CONTENTS
      </h2>

      <ul className="divide-y divide-[#eee8e0]">
        {sections.map((section, index) => (
          <li key={section.heading}>
            <a
              href={`#section-${index}`}
              className="flex items-center justify-between py-5 text-sm text-[#55514b] transition-colors hover:text-[#a47759]"
            >
              <span>
                <span className="mr-4 text-xs text-[#b69b80]">
                  0{index + 1}
                </span>
                {section.heading}
              </span>

              <span className="text-[#a47759]">↓</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}