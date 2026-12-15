"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, Phone, Plus, X } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { site } from "@/data/site";
import { cn, motionTokens } from "@/lib/utils";
import Crest from "@/components/shared/Crest";
import { OakSprig } from "@/components/shared/Botanical";

export default function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { onClose(); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; document.removeEventListener("keydown", onKey); };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-woodland text-ivory lg:hidden"
          initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          transition={{ duration: 0.65, ease: motionTokens.ease }}
        >
          <OakSprig className="pointer-events-none absolute -left-16 bottom-32 w-[28rem] rotate-[-14deg] opacity-15" />
          <div className="container flex items-center justify-between py-5">
            <Link href="/" className="flex items-center gap-3" onClick={onClose}>
              <Crest small size={50} />
              <span className="font-serif text-xl">Sea Wolf Retreat</span>
            </Link>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 hover:border-gold">
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden />
            </button>
          </div>

          <nav aria-label="Mobile" className="container mt-6 flex-1">
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {[{ label: "Home", href: "/" }, ...mainNav, { label: "Contact & Enrollment", href: "/contact" }].map((item, i) => {
                const children = "children" in item ? item.children : undefined;
                const isOpen = expanded === item.label;
                return (
                  <motion.li key={item.label}
                    initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: motionTokens.ease }}>
                    {children ? (
                      <>
                        <button type="button" onClick={() => setExpanded(isOpen ? null : item.label)} aria-expanded={isOpen}
                          className="flex w-full items-center justify-between py-5 text-left font-serif text-3xl">
                          {item.label}
                          <Plus className={cn("h-5 w-5 text-gold transition-transform duration-500", isOpen && "rotate-45")} strokeWidth={1.4} aria-hidden />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.45, ease: motionTokens.ease }} className="overflow-hidden">
                              {children.map((c) => (
                                <li key={c.href}>
                                  <Link href={c.href} onClick={onClose}
                                    className={cn("block py-2.5 pl-4 text-base text-cream/75 hover:text-gold-soft", pathname === c.href && "text-gold-soft")}>
                                    {c.label}
                                  </Link>
                                </li>
                              ))}
                              <li className="h-4" />
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link href={item.href} onClick={onClose}
                        className={cn("block py-5 font-serif text-3xl", pathname === item.href ? "text-gold-soft" : "text-ivory")}>
                        {item.label}
                      </Link>
                    )}
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }}
            className="container space-y-4 pb-10 pt-8">
            <Link href="/contact" onClick={onClose}
              className="flex w-full items-center justify-center rounded-full bg-gold py-4 text-sm font-semibold uppercase tracking-[0.16em] text-woodland">
              Enroll Your Dog
            </Link>
            <a href={site.phone.href} className="flex w-full items-center justify-center gap-2 rounded-full border border-ivory/25 py-4 text-sm">
              <Phone className="h-4 w-4 text-gold" strokeWidth={1.6} aria-hidden /> {site.phone.display}
            </a>
            <p className="flex items-center justify-center gap-2 pt-2 text-xs uppercase tracking-[0.2em] text-cream/50">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden /> {site.location.locality}, {site.location.regionName}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
