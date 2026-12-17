//HeaderUI
import Image from "next/image";
import Link from "next/link";

type HeaderUI = {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  closeMenu: () => void;
};

export default function HeaderUI({
  isMenuOpen,
  toggleMenu,
  closeMenu,
}: HeaderUI) {
  return (
    <header>
      {/* UI */}
    </header>
  );
}