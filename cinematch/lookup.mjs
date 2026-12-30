const { TMDB_TOKEN, TMDB_KEY } = process.env;
const routes = {
  trending: "trending/movie/day",
  latest: "movie/now_playing?region=IN",
  top: "movie/top_rated",
  india: "discover/movie?with_origin_country=IN&sort_by=popularity.desc",
  genres: "genre/movie/list",
};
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
export async function lookup(name, searchParams) {
  let path = Object.hasOwn(routes, name) ? routes[name] : null;
  if (/^movie\/[1-9]\d{0,8}$/.test(name))
    path =
      name +
      "?append_to_response=credits,keywords,videos,recommendations,similar,watch/providers";
  if (name === "search")
    path =
      "search/movie?query=" +
      encodeURIComponent((searchParams.get("q") || "").slice(0, 100)) +
      "&page=" +
      Math.max(1, Math.min(500, parseInt(searchParams.get("page")) || 1));

  if (!path) return null;
  if (!TMDB_TOKEN && !TMDB_KEY) throw Error("Unconfigured");
  return tmdb(path);
}
