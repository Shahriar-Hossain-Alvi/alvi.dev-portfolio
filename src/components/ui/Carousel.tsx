"use client";
import { Children, useEffect, useRef, useState } from "react";

const GAP = 16; // matches gap-4

export default function Carousel({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  const update = () => {
    const el = track.current;
    if (!el) return;
    const total = Math.ceil(
      (el.scrollWidth + GAP) / (el.clientWidth + GAP) - 0.05,
    );
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setPages(total);
    setPage(
      atEnd ? total - 1 : Math.round(el.scrollLeft / (el.clientWidth + GAP)),
    );
  };

  useEffect(() => {
    const observer = new ResizeObserver(update);
    if (track.current) observer.observe(track.current);
    return () => observer.disconnect();
  }, []);

  const goTo = (i: number) =>
    track.current?.scrollTo({
      left: i * (track.current.clientWidth + GAP),
      behavior: "smooth",
    });

  const arrow =
    "h-10 w-10 shrink-0 rounded-full border border-white/15 text-xl transition hover:border-light-blue disabled:opacity-25 disabled:hover:border-white/15";

  return (
    <div className="mt-6">
      <div
        ref={track}
        onScroll={update}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-none] [&::-webkit-scrollbar]:hidden"
      >
        {Children.map(children, (child) => (
          <div className="flex w-full shrink-0 snap-start *:w-full lg:w-[calc((100%-2rem)/3)]">
            {child}
          </div>
        ))}
      </div>

      {pages > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous"
            disabled={page === 0}
            onClick={() => goTo(page - 1)}
            className={arrow}
          >
            &lsaquo;
          </button>
          <div className="flex gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to page ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-2 rounded-full transition-all ${i === page ? "w-6 bg-light-blue" : "w-2 bg-white/25"}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next"
            disabled={page === pages - 1}
            onClick={() => goTo(page + 1)}
            className={arrow}
          >
            &rsaquo;
          </button>
        </div>
      )}
    </div>
  );
}
