import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
try {
  process.loadEnvFile(new URL(".env", import.meta.url));
} catch (e) {
  if (e.code !== "ENOENT") throw e;
}
const { TMDB_KEY, TMDB_TOKEN } = process.env;
const routes = {
  trending: "trending/movie/day",
  latest: "movie/now_playing?region=IN",
  top: "movie/top_rated",
  india: "discover/movie?with_origin_country=IN&sort_by=popularity.desc",
  genres: "genre/movie/list",
};
const files = [
  "index.html",
  "app.js",
  "catalog.js",
  "style.css",
  "hero.png",
  "reference.png",
  "ids.js",
];
const cache = new Map();
async function tmdb(path) {
  const old = cache.get(path);
  if (old?.until > Date.now()) return old.body;
  const target = new URL("https://api.themoviedb.org/3/" + path);
  const headers = {};
  if (TMDB_TOKEN) headers.Authorization = "Bearer " + TMDB_TOKEN;
  else target.searchParams.set("api_key", TMDB_KEY);
  const r = await fetch(target, {
    headers,
    signal: AbortSignal.timeout(10000),
    redirect: "error",
  });
  if (!r.ok) throw Error(String(r.status));
  const body = JSON.stringify(await r.json());
  if (cache.size >= 300) cache.delete(cache.keys().next().value);
  cache.set(path, { body, until: Date.now() + 600000 });
  return body;
}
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
          }[extname(file)],
          await readFile(new URL(file, import.meta.url)),
        );
      const name = pathname.slice(5);
      let path = Object.hasOwn(routes, name) ? routes[name] : null;
      if (/^movie\/[1-9]\d{0,8}$/.test(name))
        path =
          name + "?append_to_response=credits,keywords,videos,recommendations";
      if (name === "search")
        path =
          "search/movie?query=" +
          encodeURIComponent((searchParams.get("q") || "").slice(0, 100));
      if (!pathname.startsWith("/api/") || !path)
        return send(404, "text/plain", "Not found");
      if (!TMDB_TOKEN && !TMDB_KEY)
        return send(
          503,
          "application/json",
          '{"error":"TMDB is not configured"}',
        );
      send(200, "application/json", await tmdb(path));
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
