"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import logo from "@/app/global/assets/images/rivkala-logo.webp";
import epkRag from "@/app/global/assets/images/epk-rag-nav-bar.webp";
import aboutPaper from "@/app/global/assets/images/about.webp";
import contactPaper from "@/app/global/assets/images/contact.webp";
import livePaper from "@/app/global/assets/images/live.webp";
import musicPaper from "@/app/global/assets/images/music.webp";
import shopPaper from "@/app/global/assets/images/shop.webp";
import videosPaper from "@/app/global/assets/images/videos.webp";

const navItems = [
  { href: "/music", label: "Music", rag: musicPaper, paper: true },
  { href: "/videos", label: "Videos", rag: videosPaper, paper: true },
  { href: "/live", label: "Live", rag: livePaper, paper: true },
  { href: "/bio", label: "About", rag: aboutPaper, paper: true },
  { href: "/epk", label: "EPK", rag: epkRag, paper: false },
  { href: "/shop", label: "Shop", rag: shopPaper, paper: true },
  { href: "/contact", label: "Contact", rag: contactPaper, paper: true },
];

export default function SiteNav() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [tappedHref, setTappedHref] = useState<string | null>(null);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.body.classList.add("site-nav-drawer-open");
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("site-nav-drawer-open");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const triggerTap = (href: string) => {
    if (tapTimerRef.current !== null) {
      clearTimeout(tapTimerRef.current);
    }

    setTappedHref(href);
    tapTimerRef.current = setTimeout(() => {
      setTappedHref((currentHref) => (currentHref === href ? null : currentHref));
      tapTimerRef.current = null;
    }, 180);
  };

  return (
    <nav
      className={`site-nav${isMenuOpen ? " site-nav--drawer-open" : ""}`}
      aria-label="Primary"
    >
      <Link
        href="/"
        className="site-nav__brand"
        aria-label="Rivkala home"
        onClick={() => setIsMenuOpen(false)}
      >
        <Image
          className="site-nav__logo"
          src={logo}
          alt=""
          preload
        />
      </Link>

      <button
        type="button"
        className="site-nav__menu-button"
        aria-controls="primary-navigation-menu"
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Close primary navigation" : "Open primary navigation"}
        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
      />

      <button
        type="button"
        className="site-nav__drawer-backdrop"
        aria-label="Close primary navigation"
        aria-hidden={!isMenuOpen}
        disabled={!isMenuOpen}
        tabIndex={isMenuOpen ? 0 : -1}
        onClick={() => setIsMenuOpen(false)}
      />

      <ul
        id="primary-navigation-menu"
        className={`site-nav__list${isMenuOpen ? " site-nav__list--open" : ""}`}
      >
        {navItems.map(({ href, label, rag, paper }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);

          return (
            <li key={href} className="site-nav__item site-nav__item--graphic">
              <Link
                href={href}
                className={`site-nav__link${
                  isActive ? " site-nav__link--active" : ""
                } site-nav__link--graphic ${paper ? "site-nav__link--paper" : "site-nav__link--epk"}${
                  tappedHref === href ? " site-nav__link--tapped" : ""
                }`}
                aria-current={isActive ? "page" : undefined}
                aria-label={label}
                onPointerDown={() => triggerTap(href)}
                onClick={() => {
                  triggerTap(href);
                  setIsMenuOpen(false);
                }}
              >
                <Image
                  className="site-nav__rag"
                  src={rag}
                  alt=""
                  unoptimized={paper}
                  sizes={paper ? undefined : "9rem"}
                />
                <span className="site-nav__label">{label}</span>
                <span className="site-nav__indicator" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
