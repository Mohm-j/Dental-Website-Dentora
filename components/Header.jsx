"use client";
import { navItems } from "@/data/data";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => setIsOpen((prev) => !prev);
  const pathname = usePathname();

  return (
    <header className="border-primary-100 fixed top-0 left-0 z-40 w-full border-y bg-white py-4 lg:py-0">
      <div className="container flex items-center justify-between">
        {/* logo */}
        <Link href={"/"}>
          <Image
            src={"/images/logo.png"}
            alt="logo image"
            width={167}
            height={43}
            loading="eager"
          />
        </Link>

        {/* mobile menu */}
        <nav
          className={`absolute top-full left-0 z-30 flex w-full items-center justify-center border-y border-gray-200 bg-white/60 backdrop-blur-2xl transition-transform lg:hidden ${
            isOpen ? "translate-y-0" : "translate-y-[-170%]"
          }`}
        >
          <ul className="py-6 text-center">
            {navItems.map((i) => (
              <div key={i.id}>
                <Link
                  href={i.href}
                  className={`hover:text-primary-600 inline-block p-1.5 font-medium uppercase transition-colors ${pathname === i.href ? "text-primary-600" : ""}`}
                  onClick={handleClick}
                >
                  {i.label}
                </Link>
              </div>
            ))}
          </ul>
        </nav>

        {/* desktop menu */}
        <nav className="hidden py-6 lg:block">
          <ul className="flex items-center gap-12">
            {navItems.map((i) => (
              <div key={i.id}>
                <Link
                  href={i.href}
                  className={`hover:text-primary-600 hover:border-b-primary-600 border-b-3 border-white py-5.5 font-semibold transition-colors ${pathname === i.href ? "text-primary-600 border-b-primary-600" : ""}`}
                >
                  {i.label}
                </Link>
              </div>
            ))}
          </ul>
        </nav>

        {/* menu button */}
        <button
          className="flex size-11 items-center justify-center rounded-lg border border-gray-300 transition-colors hover:bg-gray-100 focus:bg-gray-100 lg:hidden"
          onClick={handleClick}
        >
          {isOpen ? <RiCloseLine /> : <RiMenuLine />}
        </button>
      </div>
    </header>
  );
};

export default Header;
