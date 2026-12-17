
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-[#eaeae7] bg-white">

      <div className="mx-auto max-w-7xl px-6 py-16">

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          <div className="text-center md:text-left">
            <p className="text-[9px] tracking-[0.3em] text-[#999]">
              JAPANESE FOOD JOURNAL
            </p>

            <Link href="/">
              <h2 className="mt-2 font-serif text-2xl tracking-wider text-[#252525]">
                Low-key屋さん
              </h2>
            </Link>

            <p className="mt-3 text-xs tracking-wider text-[#888]">
              Discover Japan's Hidden Food Gems.
            </p>
          </div>

          <Link
            href="/"
            className="text-[10px] tracking-[0.2em] text-[#666] transition-colors hover:text-black"
          >
            BACK TO HOME ↑
          </Link>

        </div>

        <div className="mt-14 border-t border-[#eaeae7] pt-7 text-center">
          <p className="text-[9px] tracking-[0.15em] text-[#999]">
            © 2026 Low-key屋さん. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
