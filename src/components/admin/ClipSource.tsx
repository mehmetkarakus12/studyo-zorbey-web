"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { localClip } from "@/lib/clips";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import type { Tables } from "@/types/database";

export function ClipSource({initial,onBusy,pending}:{initial?:Tables<"videos">;onBusy:(v:boolean)=>void;pending:boolean}) {
  const [type,setType] = useState(initial?.video_type ?? "youtube");
  const [url,setUrl] = useState(initial?.video_url ?? "");
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState("");
  async function upload(file:File){
    setError("");
    if(file.type !== "video/mp4" || !file.size){
      setError("Geçerli bir MP4 dosyası seçin.");return;
    }
    setBusy(true); onBusy(true);
    try {
      const storage = createClient().storage.from("clips");
      const path = crypto.randomUUID()+".mp4";
      const result = await storage.upload(path,file,{contentType:"video/mp4"});
      if (result.error) {
        if (result.error.status === 413 || /too large|maximum allowed size|entitytoolarge|payload too big/i.test(result.error.message)) {
          setError("Dosya, depolama planının yükleme sınırını aşıyor. Klip kaynağından YouTube veya Vimeo seçip bağlantıyı yapıştırabilirsiniz.");
          return;
        }
        throw result.error;
      }
      const old = localClip.exec(url);
      setUrl("/klip-dosya/"+path);
      if(old && url!==initial?.video_url) await storage.remove([old[1]]);
    } catch {setError("Yükleme tamamlanamadı. Bağlantınızı kontrol edip tekrar deneyin.")}
    finally {setBusy(false);onBusy(false)}
  }
  return <>
    <div className="flex flex-col gap-2">
      <Label htmlFor="clip-category">Kategori</Label>
      <Select id="clip-category" name="category" required defaultValue={initial?.category ?? ""}>
        <option value="" disabled>Kategori seçin</option><option value="dugun">Düğün</option><option value="nisan">Nişan</option>
      </Select>
    </div>
    <div className="flex flex-col gap-2">
      <Label htmlFor="clip-type">Klip kaynağı</Label>
      <Select id="clip-type" name="video_type" disabled={busy || pending} value={type}
        onChange={e=>{setType(e.target.value as typeof type);setUrl("");setError("")}}>
        <option value="youtube">YouTube</option><option value="mp4">MP4 dosyası veya bağlantısı</option><option value="vimeo">Vimeo</option>
      </Select>
    </div>
    <div className="flex flex-col gap-3 sm:col-span-2">
      {type==="mp4" && <>
        <Label htmlFor="clip-upload">MP4 yükle</Label>
        <input id="clip-upload" type="file" accept="video/mp4,.mp4" disabled={busy||pending} className="border border-border p-3 text-sm file:mr-4 file:cursor-pointer"
          onChange={e=>{const file=e.target.files?.[0];e.target.value="";if(file) void upload(file)}}/>
        <p role="status" className="text-sm">{busy?"Yükleniyor…":localClip.test(url)?"Dosya yüklendi. Yayınlamak için formu kaydedin.":"Dosya boyutu depolama planınıza bağlıdır. Büyük klipler için YouTube bağlantısı da kullanabilirsiniz."}</p>
        {error && <p role="alert" className="text-red-700">{error}</p>}
      </>}
      {localClip.test(url) ? <input type="hidden" name="video_url" value={url}/> : <>
        <Label htmlFor="clip-url">{type==="mp4"?"Veya doğrudan MP4 bağlantısı":"Klip bağlantısı"}</Label>
        <Input id="clip-url" required name="video_url" type="url" placeholder="https://…" value={url} readOnly={busy} onChange={e=>setUrl(e.target.value)}/>
      </>}
    </div>
  </>;
}
