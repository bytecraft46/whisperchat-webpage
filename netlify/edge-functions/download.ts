// Streams the Whisper Chat APK from the private GitHub release to the visitor as a
// direct file download, so nobody is sent to a github.com page (or a 404).
//
// Requires the GITHUB_ASSET_TOKEN environment variable in Netlify: a fine-grained
// personal access token with "Contents: read" on bytecraft46/whisperchat-auth.

const APK_URL =
  "https://github.com/bytecraft46/whisperchat-auth/releases/download/v2.0.41/whisper-chat.apk";

const APK_FILENAME = "whisper-chat.apk";

export default async function handler(_request: Request): Promise<Response> {
  const token = Netlify.env.get("GITHUB_ASSET_TOKEN");

  if (!token) {
    return new Response("APK download is not configured.", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const upstream = await fetch(APK_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/octet-stream",
    },
  });

  if (!upstream.ok || !upstream.body) {
    return new Response("APK download is temporarily unavailable.", {
      status: 502,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const headers = new Headers({
    "content-type": "application/vnd.android.package-archive",
    "content-disposition": `attachment; filename="${APK_FILENAME}"`,
    "cache-control": "public, max-age=300",
  });

  const contentLength = upstream.headers.get("content-length");
  if (contentLength) {
    headers.set("content-length", contentLength);
  }

  // Pass the stream straight through; the edge runtime never buffers the file.
  return new Response(upstream.body, { status: 200, headers });
}

export const config = { path: "/download" };
