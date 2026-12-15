"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown, Phone } from "lucide-react";
import { mainNav, type NavItem } from "@/data/navigation";
import { site } from "@/data/site";
import { cn, motionTokens } from "@/lib/utils";
import Crest from "@/components/shared/Crest";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 400 && y > prev && !menuOpen);
  });

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-gold focus:px-4 focus:py-2 focus:text-woodland">
        Skip to content
      </a>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-500 ease-retreat",
          scrolled ? "bg-woodland/92 py-3 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-md" : "bg-transparent py-5",
        )}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: motionTokens.ease }}
      >
        <div className="container flex max-w-8xl items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} — home`}>
            <Crest small size={scrolled ? 46 : 58} priority className="transition-all duration-500 drop-shadow-[0_4px_14px_rgba(0,0,0,0.35)]" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-serif text-[1.35rem] font-semibold tracking-wide text-ivory">Sea Wolf</span>
              <span className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.42em] text-gold-soft">Retreat</span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <DesktopItem key={item.label} item={item} pathname={pathname} />
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={site.phone.href} className="hidden items-center gap-2 text-sm font-medium text-cream/85 transition-colors hover:text-gold-soft xl:flex">
              <Phone className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden />
              {site.phone.display}
            </a>
            <Link
              href="/contact"
              className="hidden rounded-full bg-gold px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-woodland transition-all duration-500 ease-retreat hover:bg-gold-soft active:scale-[0.98] sm:inline-flex"
            >
              Enroll
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:border-gold lg:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="flex flex-col items-end gap-[5px]" aria-hidden>
                <span className="block h-px w-5 bg-current" />
                <span className="block h-px w-3.5 bg-gold" />
                <span className="block h-px w-5 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const active = item.href === pathname || item.children?.some((c) => c.href.split("#")[0] === pathname);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onClick); };
  }, [open]);

  const linkCls = cn(
    "relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[0.8rem] font-medium tracking-wide transition-colors",
    active ? "text-gold-soft" : "text-cream/85 hover:text-ivory",
  );

  if (!item.children) {
    return (
      <li>
        <Link href={item.href} className={linkCls} aria-current={active ? "page" : undefined}>
          {item.label}
          {active && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />}
        </Link>
      </li>
    );
  }

  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button type="button" className={linkCls} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        {item.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} strokeWidth={1.8} aria-hidden />
        {active && <motion.span layoutId="nav-dot" className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.28, ease: motionTokens.ease }}
            className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3"
          >
            <ul className="overflow-hidden rounded-sm border border-gold/15 bg-ivory p-2 shadow-[0_30px_60px_-25px_rgba(16,42,32,0.45)]">
              {item.children.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="group block rounded-sm px-4 py-3 transition-colors hover:bg-cream">
                    <span className="flex items-center justify-between font-serif text-lg text-forest">
                      {c.label}
                      <span className="h-px w-0 bg-gold transition-all duration-500 ease-retreat group-hover:w-6" aria-hidden />
                    </span>
                    {c.description && <span className="mt-0.5 block text-xs text-ink/55">{c.description}</span>}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}
