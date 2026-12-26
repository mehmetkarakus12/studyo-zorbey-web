"use client";

import { useRef, useState } from "react";
import { Play, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { playerUrl } from "@/lib/clips";
import type { PublicVideo } from "@/lib/data/videos";

const categories = {all:"Tümü", dugun:"Düğün", nisan:"Nişan"};
export function ClipGallery({clips,home=false}:{clips:PublicVideo[];home?:boolean}) {
  const [filter,setFilter] = useState("all");
  const [active,setActive] = useState<PublicVideo|null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const visible = clips.filter(c=>filter==="all" || c.category===filter);
  const src = active && playerUrl(active.video_url,active.video_type);
  return <section className={home?"bg-secondary py-20 text-white":"pb-20"}>
    <Container>
      {home ? <h2 className="mb-10 text-center font-display text-4xl sm:text-5xl">Kliplerimiz</h2> :
        <div className="mb-10 flex justify-center gap-8" aria-label="Klip kategorileri" role="group">
          {Object.entries(categories).map(([id,label])=><button key={id} type="button" aria-pressed={filter===id}
            onClick={()=>setFilter(id)} className="cursor-pointer border-b border-transparent py-3 text-sm tracking-wider aria-pressed:border-accent aria-pressed:text-accent">{label}</button>)}
        </div>}
      <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {visible.map(c=><button type="button" key={c.id} aria-label={c.title+" klibini oynat"} className="group cursor-pointer text-left"
          onClick={()=>{setActive(c);dialog.current?.showModal()}}>
          <span className="relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br from-stone-600 to-stone-950">
            {c.thumbnail_url &&
              // eslint-disable-next-line @next/next/no-img-element
              <img alt="" src={c.thumbnail_url} loading="lazy" className="absolute inset-0 size-full object-cover opacity-85 transition-transform duration-700 group-hover:scale-105"/>}
            <span className="relative grid size-14 place-items-center rounded-full border border-white/80 bg-black/20 text-white backdrop-blur-sm transition group-hover:bg-accent"><Play size={20} fill="currentColor"/></span>
          </span>
          <span className="mt-5 block text-xs tracking-[.18em] text-accent uppercase">{categories[c.category]}</span>
          <span className="mt-1 block font-display text-2xl">{c.title}</span>
        </button>)}
      </div>
      {!visible.length && <div role="status" className="py-12 text-center">
        <p className="mb-7 font-display text-2xl">{!clips.length ? "İlk kliplerimiz yakında burada." : "Bu kategoride henüz klip yok."}</p>
        <Button href="/portfolyo" variant="outline">Fotoğrafları İncele</Button>
      </div>}
      {home && <div className="mt-10 text-center"><Button href="/klipler" variant="outline-inverse">Tüm Klipleri İzle</Button></div>}
    </Container>
    <dialog ref={dialog} aria-label={active?.title ?? "Klip"} onClose={()=>setActive(null)}
      onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
      className="fixed inset-0 m-auto w-[94vw] max-w-5xl bg-transparent text-white backdrop:bg-black/90">
      {active && <div className="bg-black">
        <div className="flex items-center justify-between gap-4 p-4"><h3 className="font-display text-xl">{active.title}</h3>
          <button type="button" aria-label="Kapat" className="cursor-pointer p-2" onClick={()=>dialog.current?.close()}><X/></button></div>
        {src && (active.video_type==="mp4" ?
          <video controls autoPlay playsInline src={src} className="aspect-video max-h-[72svh] w-full" /> :
          <iframe allowFullScreen allow="autoplay; fullscreen; picture-in-picture" title={active.title} src={src} className="aspect-video max-h-[72svh] w-full"/>)}
        {active.description && <p className="p-4 text-sm text-white/80">{active.description}</p>}
      </div>}
    </dialog>
  </section>;
}
