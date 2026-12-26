import { createClient } from "@/lib/supabase/server";
import { localClip } from "@/lib/clips";

export async function GET(_: Request, {params}: {params: Promise<{file:string}>}) {
  const {file} = await params;
  if (!localClip.test("/klip-dosya/" + file)) return new Response(null,{status:404});
  const client = await createClient();
  const {data} = await client.storage.from("clips").createSignedUrl(file, 1800);
  if (!data) return new Response(null,{status:404});
  return new Response(null, {status:307, headers:{Location:data.signedUrl,"Cache-Control":"private, no-store"}});
}
