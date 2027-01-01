import { useState } from "react";
import { newYearPhotos, newYearPostUrl } from "../data/newYearPhotos";
import { getResponsiveImageProps } from "../lib/responsiveImage";
import { PhotoLightbox } from "./PhotoLightbox";

export function NewYearAlbum() {
  const [index, setIndex] = useState<number | null>(null);
  const title = "2027年 お正月のアルバム";

  return (
    <section id="new-year-2027" aria-label={title} className="mx-auto max-w-7xl scroll-mt-32 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3">
        <h2 className="font-display text-xl font-bold text-ink">{title}</h2>
        <a
          href={newYearPostUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center text-sm font-bold text-rosefog hover:underline"
        >
          Instagramで見る
        </a>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {newYearPhotos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            aria-label={`${photo.alt}を拡大表示`}
            aria-haspopup="dialog"
            onClick={() => setIndex(i)}
            className="min-w-0 bg-porcelain ring-1 ring-champagne/30 hover:ring-rosefog focus-visible:outline-rosefog"
          >
            <img
              {...getResponsiveImageProps(photo.src, "(min-width: 1280px) 288px, 24vw")}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              className="block aspect-[4/5] w-full object-contain"
            />
          </button>
        ))}
      </div>
      {index !== null && (
        <PhotoLightbox photos={newYearPhotos} index={index} label={title} onClose={() => setIndex(null)} />
      )}
    </section>
  );
}
