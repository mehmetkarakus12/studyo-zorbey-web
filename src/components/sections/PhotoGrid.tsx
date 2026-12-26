"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { DynamicMedia } from "@/components/ui/DynamicMedia";
import { Badge } from "@/components/ui/Badge";
import type { PublicPortfolioProject } from "@/lib/data/portfolio";

const control = "absolute z-10 grid size-12 cursor-pointer place-items-center rounded-full bg-black/45 text-white transition hover:bg-black/80 focus-visible:outline-2";

export function PhotoGrid({ projects, featured = false }: {
  projects: PublicPortfolioProject[];
  featured?: boolean;
}) {
  const photos = projects.flatMap(project => {
    const seen = new Set<string>();
    return [
      { src: project.cover_image_url, alt: project.title },
      { src: project.wide_image_url, alt: project.title },
      ...project.photos,
    ].flatMap(({src,alt}) => {
      if (!src || seen.has(src)) return [];
      seen.add(src);
      return [{src, alt: alt || project.title, project, first: seen.size === 1}];
    });
  });
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x:number;y:number} | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];
  function step(delta: number) {
    setIndex(i => i === null ? null : (i + delta + photos.length) % photos.length);
  }
  return <>
    <div className="mt-12 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
      {photos.map(({src, alt, project, first}, i) => featured && !first ? null : (
        <button key={project.id + src} type="button" aria-label={alt + " — tam ekran aç"}
          aria-haspopup="dialog" className="group relative block w-full cursor-zoom-in overflow-hidden text-left"
          onClick={() => {setIndex(i); dialog.current?.showModal();}}>
          <DynamicMedia src={src} alt={alt} aspect="portrait"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="transition-transform duration-700 ease-out group-hover:scale-105"/>
          {project.categoryName && <Badge className="absolute top-4 left-4">{project.categoryName}</Badge>}
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
            <span className="block font-display text-base text-white">{project.title}</span>
            {project.location && <span className="text-xs text-white/80">{project.location}</span>}
          </span>
        </button>
      ))}
    </div>
    <dialog ref={dialog} aria-label="Portfolyo fotoğrafları"
      className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-black/95 text-white backdrop:bg-black"
      onClose={() => {setIndex(null); touch.current = null;}}
      onKeyDown={e => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          step(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}>
      <button type="button" className={control+" right-3 top-3"} aria-label="Kapat" onClick={()=>dialog.current?.close()}><X/></button>
      {current && <>
        <div className="absolute inset-x-0 top-16 bottom-20 touch-pan-y touch-pinch-zoom select-none"
          onTouchStart={e => {
            const t = e.touches[0];
            touch.current = e.touches.length === 1 ? {x:t.clientX,y:t.clientY} : null;
          }}
          onTouchCancel={()=>{touch.current=null;}}
          onTouchEnd={e => {
            const start = touch.current;
            touch.current = null;
            if (!start || e.touches.length) return;
            const t = e.changedTouches[0];
            const dx = t.clientX - start.x;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(t.clientY - start.y)) step(dx < 0 ? 1 : -1);
          }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={current.src} src={current.src} alt={current.alt} draggable={false} className="size-full object-contain"/>
        </div>
        {photos.length > 1 && <>
          <button type="button" aria-label="Önceki fotoğraf" className={control+" left-2 top-1/2 -translate-y-1/2"} onClick={()=>step(-1)}><ChevronLeft/></button>
          <button type="button" aria-label="Sonraki fotoğraf" className={control+" right-2 top-1/2 -translate-y-1/2"} onClick={()=>step(1)}><ChevronRight/></button>
        </>}
        <div aria-live="polite" className="absolute inset-x-4 bottom-4 text-center">
          <p className="truncate font-display text-xl">{current.project.title}</p>
          <p className="mt-1 text-xs tracking-widest text-white/75">{(index ?? 0)+1} / {photos.length}</p>
        </div>
      </>}
    </dialog>
  </>;
}
