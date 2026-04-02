"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation({ session }) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="hidden md:flex z-10 text-xl">
        <ul className="flex gap-8 lg:gap-16 items-center">
          <li>
            <Link href="/cabins" className="hover:text-accent-400 transition-colors">
              Cabins
            </Link>
          </li>
          <li>
            <Link href="/about" className="hover:text-accent-400 transition-colors">
              About
            </Link>
          </li>
          <li>
            {session?.user?.image ? (
              <Link href="/account" className="hover:text-accent-400 transition-colors flex items-center gap-4">
                <img className="h-8 rounded-full" src={session.user.image} alt={session.user.name} referrerPolicy="no-referrer" />
                <span className="hidden lg:inline">Guest area</span>
              </Link>
            ) : (
              <Link href="/account" className="hover:text-accent-400 transition-colors">
                Guest area
              </Link>
            )}
          </li>
        </ul>
      </nav>

      {/* Mobile Menu Button */}
      <button
        className="flex md:hidden p-2 text-primary-100 z-50"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMenuOpen ? (
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-primary-950">
          <div className="flex flex-col h-full pt-20 px-6">
            <nav className="flex flex-col gap-8 text-2xl">
              <Link href="/cabins" className="hover:text-accent-400 transition-colors" onClick={() => setIsMenuOpen(false)}>
                Cabins
              </Link>
              <Link href="/about" className="hover:text-accent-400 transition-colors" onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
              <Link href="/account" className="hover:text-accent-400 transition-colors flex items-center gap-4" onClick={() => setIsMenuOpen(false)}>
                {session?.user?.image && (
                  <img className="h-10 rounded-full" src={session.user.image} alt={session.user.name} referrerPolicy="no-referrer" />
                )}
                Guest area
              </Link>
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
