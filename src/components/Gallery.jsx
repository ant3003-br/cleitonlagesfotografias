import { useState } from "react";
import { galleryImages } from "../data/galleryImages.js";
import { IconExpand } from "./Icons.jsx";
import Lightbox from "./Lightbox.jsx";

const PAGE_SIZE = 15;

export default function Gallery() {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [lightboxIndex, setLightboxIndex] = useState(null); // null = fechado

  const visibleImages = galleryImages.slice(0, visibleCount);
  const hasMore = visibleCount < galleryImages.length;

  return (
    <section id="portfolio" className="py-24 md:py-32 px-6 lg:px-10 bg-paper scroll-mt-20">
      <div className="max-w-content mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="font-mono text-[12px] tracking-widest2 uppercase text-graphite mb-5">Portfólio</p>
            <h2 className="font-display text-[36px] md:text-[52px] leading-[1.05] font-medium text-ink">
              Um recorte do trabalho.
            </h2>
          </div>
          <p className="text-graphite font-light text-[15px] max-w-xs">
            Cada imagem é um instante único — clique para ampliar.
          </p>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4">
          {visibleImages.map((image, i) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="focus-ring group relative block w-full mb-3 md:mb-4 overflow-hidden break-inside-avoid bg-mist"
              aria-label={`Ampliar fotografia ${i + 1} de ${galleryImages.length}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={i < 6 ? "eager" : "lazy"}
                className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div
                className="absolute inset-0 bg-ink/0 group-hover:bg-ink/25 transition-colors duration-500"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                <div className="w-11 h-11 border border-paper flex items-center justify-center text-paper">
                  <IconExpand className="w-5 h-5" />
                </div>
              </div>
              <span
                className="absolute bottom-2 left-2 font-mono text-[10px] text-paper opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, galleryImages.length))}
              className="focus-ring inline-flex items-center gap-2 border border-ink px-8 py-3.5 text-[13px] tracking-[0.12em] uppercase text-ink hover:bg-ink hover:text-paper transition-colors"
            >
              Carregar mais fotos
            </button>
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox images={galleryImages} startIndex={lightboxIndex} onClose={() => setLightboxIndex(null)} />
      )}
    </section>
  );
}
