import { renderHeadlineShare } from "../../../server/lib/headline-share.mjs";

export async function onRequest({ request, env }) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response(null, { status: 405, headers: { allow: "GET, HEAD" } });
  }
  const url = new URL(request.url);
  const response = await renderHeadlineShare(url, async date => {
    const asset = await env.ASSETS.fetch(new Request(new URL(`/data/editions/${date}.json`, url.origin)));
    if (asset.status === 404) return null;
    if (!asset.ok) throw new Error("Edition request failed");
    return asset.headers.get("content-type")?.includes("application/json") ? asset.json() : null;
  });
  return request.method === "HEAD" ? new Response(null, response) : response;
}
