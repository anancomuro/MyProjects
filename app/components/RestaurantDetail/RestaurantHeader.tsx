import Image from "next/image";
import type { Restaurant } from "@/data/restaurant";

type Props = {
  restaurant: Restaurant;
};

export default function RestaurantHeader({ restaurant }: Props) {
  return (
    <>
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

        <p className="mt-9 text-sm leading-9 text-[#666159]">
          {restaurant.intro ?? restaurant.description}
        </p>
      </section>
    </>
  );
}