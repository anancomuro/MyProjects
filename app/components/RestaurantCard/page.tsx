//おすすめのお店紹介ページ
import Image from "next/image";
import Link from "next/link";
import type { Restaurant } from "@/data/restaurant";

type RestaurantCard = {
  restaurant: Restaurant;
  index: number;
};

export default function RecommendationCard({
  restaurant,
  index,
}: RestaurantCard) {
  return (
    <Link
      href={`/restaurant/${restaurant.id}`}
      className="group grid gap-7 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-14"
    >
      {/* 店舗画像 */}
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#f4f4f1]">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          fill
          sizes="(max-width: 768px) 100vw, 65vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>

      {/* 店舗情報 */}
      <div className="py-3">

        <p className="text-[10px] tracking-[0.25em] text-[#92978b]">
          RECOMMENDATION 0{index + 1}
        </p>

        <div className="my-6 h-px w-10 bg-[#c7c9c1]" />

        <p className="text-[10px] tracking-widest text-[#888]">
          {restaurant.label}
        </p>

        <h3 className="mt-4 font-serif text-2xl leading-relaxed tracking-wide text-[#252525] transition-colors group-hover:text-[#92978b] md:text-3xl">
          {restaurant.name}
        </h3>

        <p className="mt-5 text-xs leading-8 tracking-wide text-[#858585] md:text-sm">
          {restaurant.description}
        </p>

        <div className="mt-9 flex items-center gap-5">
          <span className="text-[10px] tracking-[0.25em] text-[#555]">
            READ ARTICLE
          </span>

          <span className="text-sm text-[#92978b] transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </div>

      </div>
    </Link>
  );
}
