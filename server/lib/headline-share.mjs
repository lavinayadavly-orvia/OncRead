const headlinePath = /^\/share\/headline\/(\d{4}-\d{2}-\d{2})\/([a-z0-9-]+)\/?$/;

// Keep these slugs compatible with the dashboard's existing headline permalinks.
function slugFor(title) {
  return title.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function previewSummary(summary) {
  const text = summary.replace(/\s+/g, " ").trim();
  if (text.length <= 200) return text;
  const end = text.lastIndexOf(" ", 197);
  return `${text.slice(0, end > 0 ? end : 197)}...`;
}

export async function renderHeadlineShare(url, loadEdition) {
  const match = headlinePath.exec(url.pathname);
  if (!match) return new Response("Headline not found", { status: 404 });
  const [, date, slug] = match;
  let edition;
  try {
    edition = await loadEdition(date);
  } catch {
    return new Response("Headline preview temporarily unavailable", { status: 503 });
  }
  const item = edition?.headlines?.find(({ title }) => slugFor(title) === slug);
  if (!item) return new Response("Headline not found", { status: 404 });

  const title = escapeHtml(item.title);
  const description = escapeHtml(previewSummary(item.summary));
  const link = escapeHtml(new URL(`/share/headline/${date}/${slug}`, url.origin).href);
  const thumbnail = escapeHtml(new URL("/oncread-share.png", url.origin).href);
  const destination = `/#headline/${date}/${slug}`;
  return new Response(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | OncRead</title>
  <meta name="description" content="${description}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="OncRead">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${link}">
  <meta property="og:image" content="${thumbnail}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="512">
  <meta property="og:image:height" content="512">
  <meta property="og:image:alt" content="OncRead logo">
</head>
<body>
  <main>
    <h1>${title}</h1>
    <p>${escapeHtml(item.summary)}</p>
    <a id="open-headline" href="${destination}">Open headline in OncRead</a>
  </main>
  <script>location.replace(document.getElementById("open-headline").href);</script>
</body>
</html>`, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=300",
      "x-content-type-options": "nosniff"
    }
  });
}
