import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import type { Tables } from "@/types/database";

export type PublicVideo = Tables<"videos">;

/**
 * Ana sayfa "Hareket Halinde Bir Hikâye" bloğu için tek bir video seçer —
 * önce öne çıkan+aktif videolar arasından en son eklenen, hiç öne çıkan
 * yoksa aktif videolar arasından en son eklenen. Ayrı bir /videolar galeri
 * sayfası bu fazın kapsamında değildir (bkz. proje talimatları).
 */
export const getFeaturedActiveVideo = cache(async (): Promise<PublicVideo | null> => {
  const supabase = createPublicClient();

  const { data: featured } = await supabase
    .from("videos")
    .select("*")
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (featured) return featured;

  const { data: anyActive } = await supabase
    .from("videos")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true })
    .limit(1)
    .maybeSingle();

  return anyActive ?? null;
});

export const getClips = cache(async (home=false): Promise<PublicVideo[]> => {
  let query = createPublicClient().from("videos").select("*").eq("is_active",true);
  if (home) query = query.order("is_featured",{ascending:false});
  else query = query.order("sort_order",{ascending:true});
  query = query.order("created_at",{ascending:false});
  const {data,error} = await (home ? query.limit(3) : query);
  if (error) throw new Error("Klip listesi alınamadı.");
  return data ?? [];
});
