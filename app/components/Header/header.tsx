
"use client";

import Link from "next/link";
import { useHeader } from "../../Client/useHeader";
import { genres } from "@/data/sliderGenre";

export default function Header() {
  const {
    isMenuOpen,
    toggleMenu,
    closeMenu,
  } = useHeader();

  return (
    <header className="relative z-50 border-b border-[#eaeae7] bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:h-24">

        {/* ロゴ */}
        <Link
          href="/"
          onClick={closeMenu}
          className="group"
        >
          <p className="text-[9px] tracking-[0.3em] text-[#999]">
            JAPANESE FOOD JOURNAL
          </p>

          <p className="mt-1 font-serif text-2xl tracking-wider text-[#252525] transition-opacity group-hover:opacity-60 md:text-3xl">
            Low-key屋さん
          </p>
        </Link>

        {/* PCナビゲーション */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-[11px] tracking-[0.2em] text-[#555] transition-colors hover:text-[#999]"
          >
            HOME
          </Link>

          {genres.map((genre) => (
            <Link
              key={genre.id}
              href={`/genre/${genre.id}`}
              className="text-[11px] tracking-wider text-[#555] transition-colors hover:text-[#999]"
            >
              {genre.name}
            </Link>
          ))}
        </nav>

        {/* スマートフォン用メニュー */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isMenuOpen}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <span
            className={`h-px w-6 bg-[#252525] transition-all duration-300 ${
              isMenuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />

          <span
            className={`h-px w-6 bg-[#252525] transition-all duration-300 ${
              isMenuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* スマートフォン用ナビゲーション */}
      <div
        className={`grid transition-all duration-300 md:hidden ${
          isMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <nav className="overflow-hidden border-t border-[#eaeae7]">
          <div className="px-6 py-5">
            <Link
              href="/"
              onClick={closeMenu}
              className="block border-b border-[#eaeae7] py-4 text-sm tracking-wider"
            >
              HOME
            </Link>

            {genres.map((genre) => (
              <Link
                key={genre.id}
                href={`/genre/${genre.id}`}
                onClick={closeMenu}
                className="block border-b border-[#eaeae7] py-4 text-sm tracking-wider"
              >
                {genre.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
