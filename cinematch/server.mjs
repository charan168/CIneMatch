import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
try {
  process.loadEnvFile(new URL(".env", import.meta.url));
} catch (e) {
  if (e.code !== "ENOENT") throw e;
}
const { lookup } = await import("./lookup.mjs");
const files = [
  "index.html",
  "app.js",
  "supabase.js",
  "supabase-license.txt",
  "Apache-2.0.txt",
  "catalog.js",
  "style.css",
  "hero.png",
  "reference.png",
  "ids.js",
];
http
  .createServer(async (req, res) => {
    const send = (code, type, data) => {
      res.writeHead(code, {
        "Content-Type": type,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store",
      });
      res.end(data);
    };
    try {
      const { pathname, searchParams } = new URL(req.url, "http://localhost");
      const file = pathname === "/" ? "index.html" : pathname.slice(1);
      if (files.includes(file))
        return send(
          200,
          {
            ".html": "text/html; charset=utf-8",
            ".js": "text/javascript",
            ".css": "text/css",
            ".png": "image/png",
            ".txt": "text/plain",
          }[extname(file)],
          await readFile(new URL(file, import.meta.url)),
        );
      const name = pathname.slice(5);
      const body =
        pathname.startsWith("/api/") && (await lookup(name, searchParams));
      if (!body) return send(404, "text/plain", "Not found");
      send(200, "application/json", body);
    } catch (e) {
      console.warn(
        "TMDB request failed",
        /^\d+$/.test(e.message) ? e.message : e.cause?.code || e.name,
      );
      send(502, "application/json", '{"error":"Service unavailable"}');
    }
  })
  .listen(Number(process.env.PORT || 4176), "127.0.0.1", () =>
    console.log("CineMatch ready"),
  );
