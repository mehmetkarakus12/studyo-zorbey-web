import { ClipGallery } from "./ClipGallery";
import { getClips } from "@/lib/data/videos";

export async function HomeClips() {
  const clips = await getClips(true);
  if (!clips.length) return null;
  return <ClipGallery clips={clips} home />;
}
