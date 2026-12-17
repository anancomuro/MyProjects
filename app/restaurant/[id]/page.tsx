
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { recRestaurants } from "@/data/restaurant";

type RestaurantPage = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RestaurantPage({
  params,
}: RestaurantPage) {
  const { id } = await params;

  const restaurant = recRestaurants.find(
    (item) => item.id === Number(id)
  );

  if (!restaurant) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#faf9f6]">

      <article className="mx-auto max-w-4xl px-6 py-12 md:py-20">

        {/* 戻るリンク */}
        <Link
          href={`/genre/${restaurant.genreId}`}
          className="text-xs tracking-widest text-[#8b8278] transition-colors hover:text-[#a47759]"
        >
          ← BACK TO CATEGORY
        </Link>

        {/* メイン画像 */}
        <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#eeeae3] md:aspect-[16/10]">

          <Image
            src={restaurant.image}
            alt={restaurant.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-contain"
          />

        </div>

        {/* 記事タイトル */}
        <section className="mt-10">

          <div className="flex flex-wrap items-center gap-3 text-xs tracking-wider">

            <span className="text-[#a47759]">
              {restaurant.label}
            </span>

            <span className="text-[#d2c9bf]">/</span>

            <span className="text-[#8b8278]">
              {restaurant.date ?? ""}
            </span>

          </div>

          <h1 className="mt-6 font-serif text-3xl font-medium leading-relaxed tracking-wide text-[#292722] md:text-4xl">
            {restaurant.name}
          </h1>

          {/* タグ */}
          {restaurant.tags && restaurant.tags.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2">

              {restaurant.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#e4ddd4] px-4 py-2 text-[10px] tracking-wider text-[#77736c]"
                >
                  #{tag}
                </span>
              ))}

            </div>
          )}

          {/* 紹介文 */}
          <p className="mt-9 text-sm leading-9 text-[#666159]">
            {restaurant.intro ?? restaurant.description}
          </p>

        </section>

        {/* 目次 */}
        {restaurant.sections &&
          restaurant.sections.length > 0 && (

            <section className="mt-16 border border-[#e5ded5] bg-white px-7 py-10 md:px-12">

              <h2 className="mb-8 text-center font-serif text-2xl tracking-widest text-[#a47759]">
                CONTENTS
              </h2>

              <ul className="divide-y divide-[#eee8e0]">

                {restaurant.sections.map((section, index) => (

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

                      <span className="text-[#a47759]">
                        ↓
                      </span>

                    </a>

                  </li>

                ))}

              </ul>

            </section>
          )}

        {/* 記事本文 */}
        {restaurant.sections &&
          restaurant.sections.length > 0 && (

            <div className="mt-20 space-y-24">

              {restaurant.sections.map((section, index) => (

                <section
                  key={section.heading}
                  id={`section-${index}`}
                  className="scroll-mt-10"
                >

                  {/* 見出し */}
                  <div className="mb-9">

                    <p className="mb-3 text-[10px] tracking-[0.3em] text-[#a47759]">
                      ARTICLE 0{index + 1}
                    </p>

                    <h2 className="border-b border-[#e5ded5] pb-5 font-serif text-2xl font-medium leading-relaxed tracking-wide text-[#292722] md:text-3xl">
                      {section.heading}
                    </h2>

                  </div>

                  {/* 本文 */}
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

                  {/* セクション画像 */}
                  {section.image && (

                    <figure className="mt-10">

                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#eeeae3]">

                        <Image
                          src={section.image}
                          alt={section.imageCaption ?? section.heading}
                          fill
                          sizes="(max-width: 768px) 100vw, 896px"
                          className="object-contain"
                        />

                      </div>

                      {section.imageCaption && (

                        <figcaption className="mt-4 text-center text-xs tracking-wider text-[#999188]">
                          {section.imageCaption}
                        </figcaption>

                      )}

                    </figure>

                  )}

                </section>

              ))}

            </div>

          )}

          {/* 店舗外観 */}
{restaurant.exteriorImage && (
  <section className="mt-32">

    <div className="mb-10 text-center">

      <p className="text-[10px] tracking-[0.35em] text-[#92978b]">
        RESTAURANT INFORMATION
      </p>

      <h2 className="mt-4 font-serif text-3xl tracking-widest text-[#292722]">
        お店の外観
      </h2>

      <div className="mx-auto mt-6 h-px w-12 bg-[#92978b]" />

      <p className="mt-6 text-sm leading-8 text-[#77736c]">
        お店の雰囲気もぜひご覧ください。
      </p>

    </div>

    <figure>

      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#eeeae3]">

        <Image
          src={restaurant.exteriorImage}
          alt={`${restaurant.name}の外観`}
          fill
          sizes="(max-width: 768px) 100vw, 896px"
          className="object-cover"
        />

      </div>

      {restaurant.exteriorCaption && (
        <figcaption className="mt-5 text-center text-xs tracking-wider text-[#999188]">
          {restaurant.exteriorCaption}
        </figcaption>
      )}
      </figure>
      </section>
    )}

        {/* 記事未登録の場合 */}
        {(!restaurant.sections || restaurant.sections.length === 0) && (

          <div className="mt-16 border-y border-[#e5ded5] py-12 text-center">

            <p className="font-serif text-xl text-[#292722]">
              More information coming soon.
            </p>

            <p className="mt-4 text-sm leading-8 text-[#77736c]">
              お店の詳しい紹介記事は、現在準備中です。
            </p>

          </div>

        )}

        {/* 戻るリンク */}
        <div className="mt-20 border-t border-[#e5ded5] pt-10 text-center">

          <Link
            href={`/genre/${restaurant.genreId}`}
            className="inline-block border-b border-[#b69b80] pb-2 text-xs tracking-[0.2em] text-[#a47759] transition-colors hover:text-[#292722]"
          >
            BACK TO CATEGORY →
          </Link>

        </div>

      </article>

    </main>
  );
}
