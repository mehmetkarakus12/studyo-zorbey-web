export const localClip = /^\/klip-dosya\/([a-f0-9-]{36}\.mp4)$/;
export function playerUrl(raw: string, type: string) {
  if (type === "mp4" && localClip.test(raw)) return raw;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    const host = url.hostname.replace(/^(www\.|m\.)/, "");
    const parts = url.pathname.split("/").filter(Boolean);
    if (type === "youtube") {
      const id = host === "youtu.be" ? parts[0] :
        ["youtube.com", "youtube-nocookie.com"].includes(host) ?
          (["shorts", "embed", "live"].includes(parts[0]) ? parts[1] : url.searchParams.get("v")) : null;
      if (id && /^[\w-]{11}$/.test(id)) return "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1";
    }
    if (type === "vimeo" && ["vimeo.com","player.vimeo.com"].includes(host)) {
      const i = parts[0] === "video" ? 1 : 0;
      const hash = url.searchParams.get("h") || parts[i+1];
      if (/^\d+$/.test(parts[i])) return "https://player.vimeo.com/video/" + parts[i] + "?autoplay=1" + (hash ? "&h=" + encodeURIComponent(hash) : "");
    }
    if (type === "mp4" && /\.mp4$/i.test(url.pathname)) return raw;
  } catch { return null; }
  return null;
}
