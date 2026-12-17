import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import { genres } from "@/data/sliderGenre";
import { recRestaurants } from "@/data/recRestaurant";

import RecommendationCard from "@/app/components/RestaurantCard/page";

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

  // 存在しないIDなら404ページへ
  if (!currentGenre) {
    notFound();
  }

  // 選択されたジャンルに属するレストランを取得
  const genreRestaurants = recRestaurants.filter(
    (restaurant) => restaurant.genreId === currentGenre.id
  );

  return (
    <main className="min-h-screen bg-white">

      {/* ジャンルのメインビジュアル */}
      <section className="relative flex h-72 items-center justify-center overflow-hidden md:h-96">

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
          <p className="text-sm font-medium tracking-[0.3em]">
            DISCOVER RESTAURANTS
          </p>

          <h1 className="mt-4 text-4xl font-bold md:text-5xl">
            {currentGenre.name}
          </h1>

          <p className="mt-5 text-sm md:text-base">
            {currentGenre.description}
          </p>
        </div>
      </section>

      {/* パンくずリスト */}
      <div className="mx-auto max-w-7xl px-6 pt-8">
        <nav className="text-sm text-gray-500">
          <Link href="/" className="transition hover:text-red-700">
            HOME
          </Link>

          <span className="mx-3">/</span>

          <span className="text-gray-900">
            {currentGenre.name}
          </span>
        </nav>
      </div>

      {/* レストラン一覧 */}
      <section className="mx-auto max-w-7xl px-6 py-16">

        <div className="mb-16 text-center">
          <p className="text-sm font-medium tracking-[0.3em] text-gray-500">
            RECOMMENDED RESTAURANTS
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            {currentGenre.name} のおすすめ店
          </h2>

          <p className="mt-5 text-gray-600">
            ぜひ訪れてほしい、こだわりのお店をご紹介します。
          </p>
        </div>

        {genreRestaurants.length > 0 ? (
          <div className="space-y-24">
            {genreRestaurants.map((restaurant) => (
              <RecommendationCard
                key={restaurant.id}
                restaurant={restaurant}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg font-medium text-gray-700">
              こちらのジャンルのお店は、現在準備中です。
            </p>

            <p className="mt-3 text-sm text-gray-500">
              おすすめのお店を順次追加していきます。
            </p>
          </div>
        )}

      </section>
    </main>
  );
}