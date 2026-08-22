"use client";
import { useActiveSection } from "@/src/hooks/useActiveSection";
import navLink from "@/src/types/navLink";

const NAV_ITEMS: navLink[] = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "featured", label: "Featured" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const activeId = useActiveSection(NAV_ITEMS.map((item) => item.id));

  return (
    <nav className="flex justify-between items-center h-16 font-inter fixed top-0 left-0 right-0 z-10 bg-[#0f172a] px-5">
      <div>
        <a href="/" className="text-3xl font-bold font-hanken">
          ALVI.DEV
        </a>
      </div>

      <div>
        <ul className="flex space-x-3">
          {NAV_ITEMS.map((item) => (
            <li key={item.id} className="group">
              <a
                href={`#${item.id}`}
                className={`${activeId === item.id ? "text-light-blue underline underline-offset-3" : "text-paragraph"} relative`}
              >
                {item.label}

                {/* underline */}
                <span className="absolute bottom-0 left-0 w-full h-px scale-x-0 bg-light-blue transition-transform duration-300 ease-in-out origin-right group-hover:scale-x-100 group-hover:origin-left"></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
