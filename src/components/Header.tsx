"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Values", href: "#values" },
  { label: "Message", href: "#message" },
  { label: "Company", href: "#company" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300 ${
        scrolled || open
          ? "border-b border-british-green/10 shadow-[0_8px_24px_-20px_rgba(14,47,42,0.25)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 md:px-10 md:py-4">
        <Link
          href="#top"
          aria-label="Noveria — トップへ"
          className="flex items-center"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/logo-horizontal.png"
            alt="Noveria"
            width={2081}
            height={456}
            priority
            className="h-10 w-auto object-contain md:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {navItems.slice(0, -1).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm tracking-wide text-graphite transition-colors hover:text-british-green"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full border border-british-green bg-british-green px-5 py-2 text-sm tracking-wide text-porcelain transition-all hover:bg-british-green-dark"
          >
            Contact Us
            <span
              aria-hidden="true"
              className="text-brass-soft transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </nav>

        <button
          type="button"
          aria-label={open ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative h-10 w-10 md:hidden"
        >
          <span
            className={`absolute left-2 top-3.5 h-px w-6 bg-graphite transition-transform duration-300 ${
              open ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`absolute left-2 top-6 h-px w-6 bg-graphite transition-transform duration-300 ${
              open ? "-translate-y-1 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`md:hidden ${
          open ? "max-h-[80vh]" : "max-h-0"
        } overflow-hidden bg-white transition-[max-height] duration-300 ease-in-out`}
      >
        <nav className="flex flex-col gap-1 px-6 pb-8 pt-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-british-green/10 py-4 text-base tracking-wide text-graphite"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-british-green px-5 py-3 text-sm tracking-wide text-porcelain"
          >
            Contact Us
            <span aria-hidden="true" className="text-brass-soft">
              →
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
