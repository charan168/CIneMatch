import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

await mkdir("site/api/movie", { recursive: true });
for (const file of [
  "app.js",
  "style.css",
  "hero.png",
  "reference.png",
  "catalog.js",
  "ids.js",
]) {
  await copyFile(new URL(file, import.meta.url), "site/" + file);
}
const index = await readFile(new URL("index.html", import.meta.url), "utf8");
const info = { ids: [], updated: null };
if (process.env.TMDB_KEY) {
  const server = spawn(process.execPath, ["cinematch/server.mjs"], {
    env: { ...process.env, PORT: "4187" },
    stdio: "inherit",
  });
  async function load(path) {
    for (let i = 0; i < 3; i++) {
      try {
        const r = await fetch("http://127.0.0.1:4187/api/" + path);
        if (r.ok) return await r.json();
      } catch {}
      await sleep(500 * (i + 1));
    }
    throw Error("Unable to refresh " + path);
  }
  const save = (path, data) =>
    writeFile("site/api/" + path + ".json", JSON.stringify(data));
  try {
    const ids = new Set([157336, 27205, 693134, 155]);
    for (const path of ["genres", "trending", "latest", "top", "india"]) {
      const data = await load(path);
      for (const m of data.results || []) if (!m.adult) ids.add(m.id);
      await save(path, data);
    }
    for (const id of ids) {
      const path = "movie/" + id;
      const movie = await load(path);
      const {
        title,
        release_date,
        vote_average,
        vote_count,
        overview,
        poster_path,
        genres,
        runtime,
        keywords,
        videos,
        original_language,
        similar,
        recommendations,
      } = movie;
      await save(path, {
        id,
        title,
        release_date,
        vote_average,
        vote_count,
        overview,
        poster_path,
        genres,
        runtime,
        keywords,
        videos,
        original_language,
        similar,
        recommendations,
        credits: {
          cast: movie.credits.cast.slice(0, 8).map(({ name }) => ({ name })),
        },
      });
      info.ids.push(id);
      await sleep(150);
    }
    info.updated = new Date().toISOString();
  } finally {
    server.kill();
  }
}
await writeFile(
  "site/index.html",
  index.replace(
    '<script src="app.js">',
    "<script>window.snapshot=" +
      JSON.stringify(info) +
      '</script><script src="app.js">',
  ),
);
console.log("Published movie detail count:", info.ids.length);
