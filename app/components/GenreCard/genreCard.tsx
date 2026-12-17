//
import Link from "next/link";
import Image from "next/image";
import type { Genre } from "@/data/sliderGenre";

type GenreCard = {
  genre: Genre;
};

export default function GenreCard({ genre }: GenreCard) {
  return (
    <Link
      href={`/genre/${genre.id}`}
      className="group block w-full"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4f4f1]">
        <Image
          src={genre.image}
          alt={genre.name}
          fill
          sizes="(max-width: 768px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>

      <div className="pt-5">
        <p className="text-[9px] tracking-[0.2em] text-[#999]">
          EXPLORE GENRE
        </p>

        <h3 className="mt-2 font-serif text-lg tracking-wider text-[#252525] transition-colors group-hover:text-[#92978b]">
          {genre.name}
        </h3>

        <p className="mt-2 text-[11px] leading-6 text-[#888]">
          {genre.description}
        </p>
      </div>
    </Link>
  );
}
