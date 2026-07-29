"use client";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Projects", "/projects"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];
export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const f = () => setSolid(scrollY > 30);
    addEventListener("scroll", f);
    return () => removeEventListener("scroll", f);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${solid || open ? "bg-black/95 shadow-xl" : "bg-gradient-to-b from-black/80 to-transparent"}`}
      style={{ maxWidth: 1920, marginInline: "auto" }}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="header-brand" aria-label="PowerCoat Engineering home">
          <Image
            src="/images/powercoat-logo.png"
            alt="PowerCoat Engineering"
            width={1536}
            height={1024}
            priority
          />
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {links.map(([n, h]) => (
            <Link
              key={h}
              href={h}
              className={`text-xs font-bold uppercase tracking-widest transition hover:text-[#d4a72c] ${path === h ? "text-[#d4a72c]" : "text-neutral-300"}`}
            >
              {n}
            </Link>
          ))}
        </nav>
        <Link href="/contact" className="btn btn-gold header-quote !min-h-11">
          Get a quote <ArrowUpRight size={16} />
        </Link>
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden ml-3"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="container pb-8 flex flex-col gap-5 lg:hidden">
          {links.map(([n, h]) => (
            <Link
              onClick={() => setOpen(false)}
              key={h}
              href={h}
              className="display text-3xl border-b border-white/10 pb-3"
            >
              {n}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
