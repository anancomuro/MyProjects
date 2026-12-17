//一つの店のおすすめページ
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { genres } from "@/data/sliderGenre";
import { recRestaurants } from "@/data/restaurant";

import RestaurantCard from "@/app/components/RestaurantCard/page";

type GenrePage = {
  params: Promise<{
    id: string;
  }>;
};

export default async function GenrePage({
  params,
}: GenrePage) {
  const { id } = await params;

  // URLのIDからジャンルを取得
  const currentGenre = genres.find(
    (genre) => genre.id === Number(id)
  );

  if (!currentGenre) {
    notFound();
  }

  // 選択したジャンルの店舗だけ取得
  const genreRestaurants = recRestaurants.filter(
    (restaurant) => restaurant.genreId === currentGenre.id
  );

  return (
    <main className="min-h-screen bg-[#faf9f6]">

      {/* メインビジュアル */}
      <section className="relative flex h-72 items-center justify-center overflow-hidden md:h-[420px]">

        <Image
          src={currentGenre.image}
          alt={currentGenre.name}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 px-6 text-center text-white">

          <p className="text-[10px] tracking-[0.4em] text-white/80">
            DISCOVER RESTAURANTS
          </p>

          <h1 className="mt-5 font-serif text-4xl font-medium tracking-widest md:text-6xl">
            {currentGenre.name}
          </h1>

          <div className="mx-auto mt-6 h-px w-12 bg-white/70" />

          <p className="mt-6 text-sm tracking-wider">
            {currentGenre.description}
          </p>

        </div>

      </section>

      {/* パンくずリスト */}
      <div className="mx-auto max-w-7xl px-6 pt-9">

        <nav className="text-xs tracking-wider text-[#999188]">

          <Link
            href="/"
            className="transition-colors hover:text-[#a47759]"
          >
            HOME
          </Link>

          <span className="mx-3">/</span>

          <span className="text-[#292722]">
            {currentGenre.name}
          </span>

        </nav>

      </div>

      {/* おすすめ店舗 */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        <div className="mb-16 text-center">

          <p className="text-[10px] tracking-[0.35em] text-[#a47759]">
            RECOMMENDED RESTAURANTS
          </p>

          <h2 className="mt-4 font-serif text-3xl font-medium tracking-wider text-[#292722] md:text-4xl">
            {currentGenre.name} のおすすめ店
          </h2>

          <div className="mx-auto mt-7 h-px w-12 bg-[#b69b80]" />

          <p className="mt-6 text-sm leading-8 text-[#77736c]">
            ぜひ訪れてほしい、こだわりのお店をご紹介します。
          </p>

        </div>

        {genreRestaurants.length > 0 ? (

          <div className="space-y-24 md:space-y-32">

            {genreRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
              />
            ))}

          </div>

        ) : (

          <div className="py-24 text-center">

            <p className="font-serif text-2xl text-[#292722]">
              Coming Soon
            </p>

            <p className="mt-5 text-sm leading-8 text-[#77736c]">
              こちらのジャンルのお店は、現在準備中です。
              <br />
              おすすめのお店を順次追加していきます。
            </p>

            <Link
              href="/"
              className="mt-8 inline-block border-b border-[#b69b80] pb-2 text-xs tracking-widest text-[#a47759] transition-colors hover:text-[#292722]"
            >
              BACK TO HOME →
            </Link>

          </div>

        )}

      </section>

    </main>
  );
}
