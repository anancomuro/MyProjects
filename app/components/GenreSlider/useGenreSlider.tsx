
"use client";

import { useEffect, useState } from "react";
import GenreCard from "../GenreCard/genreCard";
import { genres } from "@/data/sliderGenre";

const sliderGenres = [...genres, ...genres.slice(0, 3)];

export default function GenreSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransition, setIsTransition] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((current) => current + 1);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (currentIndex === genres.length) {
      const timer = setTimeout(() => {
        setIsTransition(false);
        setCurrentIndex(0);
      }, 700);

      return () => clearTimeout(timer);
    }

    if (!isTransition) {
      const timer = setTimeout(() => {
        setIsTransition(true);
      }, 50);

      return () => clearTimeout(timer);
    }
  }, [currentIndex, isTransition]);

  return (
    <section className="border-y border-[#e9e3db] bg-[#faf9f6] py-10 md:py-14">

      <div className="mx-auto max-w-7xl overflow-hidden px-3 md:px-6">

        <div
          className={`flex ${
            isTransition
              ? "transition-transform duration-700 ease-in-out"
              : ""
          }`}
          style={{
            width: `${(sliderGenres.length / 3) * 100}%`,
            transform: `translateX(-${(currentIndex * 100) / sliderGenres.length}%)`,
          }}
        >
          {sliderGenres.map((genre, index) => (
            <div
              key={`${genre.id}-${index}`}
              className="shrink-0 px-2 md:px-3"
              style={{
                width: `${100 / sliderGenres.length}%`,
              }}
            >
              <GenreCard genre={genre} />
            </div>
          ))}
        </div>

      </div>

    </section>
  );
}
