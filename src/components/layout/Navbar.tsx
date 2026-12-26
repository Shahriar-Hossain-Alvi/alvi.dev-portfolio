"use client";
import { useActiveSection } from "@/src/hooks/useActiveSection";
import navLink from "@/src/types/navLink";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { stories, videoUrl } from "@/src/data/content";
import { Menu } from "@deemlol/next-icons";

const NAV_ITEMS: navLink[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/#about" },
  ...(videoUrl ? [{ id: "video", label: "Video", href: "/#video" }] : []),
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "featured", label: "Featured", href: "/#featured" },
  { id: "debug-log", label: "Debug Log", href: "/#debug-log" },
  ...(stories.some((s) => s.title && s.body)
    ? [{ id: "blog", label: "Blog", href: "/#blog" }]
    : []),
  { id: "contact", label: "Contact", href: "/#contact" },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const activeId = useActiveSection(SECTION_IDS);

  return (
    <nav className="fixed top-0 left-0 right-0 z-10 bg-[#0f172a] px-5">
      <div className="h-16 font-inter flex justify-between items-center mx-auto max-w-screen-2xl">
        <div>
          <a href="/" className="text-xl sm:text-3xl font-bold font-hanken">
            ALVI.DEV
          </a>
        </div>

        <button
          type="button"
          className="absolute z-30 right-5 lg:hidden"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <span className="text-red-600 text-xl font-bold">X</span>
          ) : (
            <Menu size={20} color="#FFFFFF" strokeWidth={1.5} />
          )}
        </button>

        <div>
          <ul
            className={`${open ? "flex" : "hidden"} absolute left-0 right-0 top-16 flex-col gap-4 bg-[#0f172a] p-5 lg:static lg:flex lg:flex-row lg:p-0`}
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === "projects"
                  ? pathname === "projects"
                  : pathname === "/" && activeId === item.id;
              return (
                <li key={item.id} className="group">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`${isActive ? "text-light-blue underline underline-offset-3" : "text-paragraph"} relative`}
                  >
                    {item.label}

                    {/* underline */}
                    <span className="absolute bottom-0 left-0 w-full h-px scale-x-0 bg-light-blue transition-transform duration-300 ease-in-out origin-right group-hover:scale-x-100 group-hover:origin-left"></span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
