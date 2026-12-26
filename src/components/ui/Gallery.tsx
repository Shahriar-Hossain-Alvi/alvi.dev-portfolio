"use client";
import Image from "next/image";
import { useState } from "react";

export default function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);
  const move = (step: number) => setActive((i) => (i + step + images.length) % images.length);
  const arrow = "absolute top-1/2 h-11 w-11 -translate-y-1/2 rounded-full bg-black/70 text-2xl";

  return (
    <div>
      <div className="relative h-64 rounded-2xl bg-footer-bg sm:h-[28rem]">
        <Image src={images[active]} alt={`${name} screenshot ${active + 1}`} fill sizes="(max-width: 768px) 100vw, 768px" className="object-contain" />
        {images.length > 1 && (
          <>
            <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)} className={`${arrow} left-2`}>&lsaquo;</button>
            <button type="button" aria-label="Next screenshot" onClick={() => move(1)} className={`${arrow} right-2`}>&rsaquo;</button>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {images.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} className={`shrink-0 rounded border-2 ${i === active ? "border-light-blue" : "border-transparent"}`}>
              <Image src={src} alt={`Show screenshot ${i + 1}`} width={80} height={80} className="h-20 w-20 object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
