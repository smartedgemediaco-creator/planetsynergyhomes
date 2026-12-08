"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Gallery({
  images,
  alt,
}: {
  images: { url: string; alt: string | null }[];
  alt: string;
}) {
  const [active, setActive] = useState(0);
  const list = images.length
    ? images
    : [
        {
          url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Building-in-victoria-island-lagos.jpg/1920px-Building-in-victoria-island-lagos.jpg",
          alt,
        },
      ];
  const current = list[Math.min(active, list.length - 1)];

  return (
    <div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl2 bg-mist">
        <Image
          src={current.url}
          alt={current.alt || alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover"
        />
      </div>
      {list.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {list.map((image, i) => (
            <button
              key={`${image.url}-${i}`}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                "relative aspect-[4/3] overflow-hidden border-2 transition-all",
                i === active
                  ? "border-brand-blue"
                  : "border-transparent opacity-70 hover:opacity-100",
              )}
            >
              <Image
                src={image.url}
                alt={image.alt || `${alt} — image ${i + 1}`}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
