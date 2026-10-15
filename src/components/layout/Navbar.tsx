"use client";
import { useActiveSection } from "@/src/hooks/useActiveSection";
import navLink from "@/src/types/navLink";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS: navLink[] = [
  { id: "home", label: "Home", href: "/" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "featured", label: "Featured", href: "/#featured" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const activeId = useActiveSection(["home", "skills", "featured", "contact"]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-10 bg-[#0f172a] px-5">
      <div className="h-16 font-inter flex justify-between items-center mx-auto max-w-screen-2xl">
        <div>
          <a href="/" className="text-xl sm:text-3xl font-bold font-hanken">
            ALVI.DEV
          </a>
        </div>

        <div>
          <ul className="flex space-x-3">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.id === "projects"
                  ? pathname === "projects"
                  : pathname === "/" && activeId === item.id;
              return (
                <li key={item.id} className="group">
                  <Link
                    href={item.href}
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
