"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site";
import Sparkle from "./Sparkle";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Cierra el menú móvil al cambiar de página
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Principal">
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-list"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menú</span>
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>

        <ul id="nav-list" className={`nav-list ${open ? "is-open" : ""}`}>
          {navLinks.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li aria-hidden="true" className="nav-sparkle">
            <Sparkle size={16} />
          </li>
        </ul>
      </nav>
      <ThemeToggle />
    </header>
  );
}
