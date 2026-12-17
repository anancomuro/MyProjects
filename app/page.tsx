import GenreSlider from "./components/GenreSlider/useGenreSlider";
import RecommendationCard from "./components/RestaurantCard/page";
import { recRestaurants } from "@/data/restaurant";

// Homeに表示する店舗ID
const homeRecommendedIDs = [1, 2, 3];

// 指定したIDの店舗データだけ取得
const homeRestaurants = recRestaurants.filter(
  (restaurant) => homeRecommendedIDs.includes(restaurant.id)
);

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6]">

      {/* ジャンルスライダー */}
      <GenreSlider />

      {/* おすすめ店舗 */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">

        {/* セクションタイトル */}
        <div className="mb-16 text-center md:mb-20">

          <p className="text-[10px] font-medium tracking-[0.35em] text-[#a47759]">
            EDITOR'S SELECTION
          </p>

          <h1 className="mt-4 font-serif text-3xl font-medium tracking-widest text-[#292722] md:text-4xl">
            とっておきの3店
          </h1>

          <div className="mx-auto mt-7 h-px w-12 bg-[#b69b80]" />

          <p className="mt-6 text-sm leading-8 text-[#77736c]">
            私がおすすめする、ぜひ訪れてほしいお店。
          </p>

        </div>

        {/* おすすめ店舗一覧 */}
        <div className="space-y-24 md:space-y-32">

          {homeRestaurants.map((restaurant, index) => (
            <RecommendationCard
              key={restaurant.id}
              restaurant={restaurant}
              index= {index}
            />
          ))}

        </div>

      </section>

    </main>
  );
}