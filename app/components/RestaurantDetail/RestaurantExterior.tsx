import Image from "next/image";

type Props = {
  image?: string;
  caption?: string;
  restaurantName: string;
};

export default function RestaurantExterior({
  image,
  caption,
  restaurantName,
}: Props) {
  if (!image) return null;

  return (
    <section className="mt-32">
      <div className="mb-9 text-center">
        <p className="mb-3 text-[10px] tracking-[0.3em] text-[#a47759]">
          RESTAURANT INFORMATION
        </p>

        <h2 className="font-serif text-2xl tracking-widest text-[#292722] md:text-3xl">
          お店の外観
        </h2>
      </div>

      <figure>
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#eeeae3]">
          <Image
            src={image}
            alt={`${restaurantName}の外観`}
            fill
            sizes="(max-width: 768px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        {caption && (
          <figcaption className="mt-4 text-center text-xs leading-7 tracking-wider text-[#999188]">
            {caption}
          </figcaption>
        )}
      </figure>
    </section>
  );
}