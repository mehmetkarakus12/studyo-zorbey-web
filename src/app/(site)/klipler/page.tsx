import { PageHero } from "@/components/sections/PageHero";
import { ClipGallery } from "@/components/sections/ClipGallery";
import { getClips } from "@/lib/data/videos";
export const revalidate = 300;
export const metadata = {title:"Kliplerimiz", description:"Stüdyo Zorbey imzalı düğün ve nişan klipleri.", alternates:{canonical:"/klipler"}};

export default async function ClipsPage() {
  return <>
    <PageHero align="center" eyebrow="Düğün & Nişan" title="Kliplerimiz" />
    <ClipGallery clips={await getClips()} />
  </>;
}
