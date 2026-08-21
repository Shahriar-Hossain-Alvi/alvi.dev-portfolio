"use client";
import { useActiveSection } from "@/src/hooks/useActiveSection";
import navLink from "@/src/types/navLink";

const NAV_ITEMS: navLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "featured", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  return (
    <nav className="flex justify-between items-center h-12 font-inter fixed top-0 left-0 right-0 z-10 bg-[#0f172a] px-5">
      <div>ALVI.DEV</div>

      <div>
        <ul className="flex space-x-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`${activeId === item.id ? " font-medium underline" : ""} cursor-pointer`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
