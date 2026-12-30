import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

await mkdir("site/api/movie", { recursive: true });
for (const file of [
  "app.js",
  "supabase.js",
  "supabase-license.txt",
  "Apache-2.0.txt",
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
    const ids = new Set([
      157336, 27205, 693134, 155, 329865, 335984, 286217, 299534, 634649,
      496243, 313369, 372058, 438631, 414906, 872585, 20453, 579974, 360814,
      256040, 666277, 564147, 148265, 587412, 670292, 23790, 690957, 473234,
      743563, 628241, 872906, 858485, 894803, 592898, 37172, 679018, 369925,
      563604, 1068452, 857598, 801688, 868660, 1291608, 1118224, 1163258,
      350312, 687163, 770906, 781732, 811941, 1080365, 1022453,
    ]);
    for (const path of ["genres", "trending", "latest", "top", "india"]) {
      const data = await load(path);
      for (const m of data.results || []) if (!m.adult) ids.add(m.id);
      await save(path, data);
    }
    const source = await readFile("cinematch/ids.js", "utf8");
    for (const id of JSON.parse(source.slice(source.indexOf("["))).slice(
      0,
      150,
    ))
      ids.add(id);
    const queue = [...ids];
    async function worker() {
      while (queue.length) {
        const id = queue.shift();
        const path = "movie/" + id;
        const movie = await load(path).catch(() => null);
        if (!movie || movie.adult) {
          console.warn("Skipped unavailable film", id);
          continue;
        }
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
          backdrop_path: movie.backdrop_path,
          tagline: movie.tagline,
          original_title: movie.original_title,
          providers: Object.fromEntries(
            Object.entries(movie["watch/providers"]?.results || {}).filter(
              ([code]) =>
                [
                  "IN",
                  "US",
                  "GB",
                  "CA",
                  "AU",
                  "DE",
                  "FR",
                  "JP",
                  "KR",
                  "AE",
                  "SG",
                ].includes(code),
            ),
          ),
          credits: {
            crew: movie.credits.crew
              .filter((c) =>
                ["Director", "Screenplay", "Writer"].includes(c.job),
              )
              .map(({ name, job }) => ({ name, job })),
            cast: movie.credits.cast
              .slice(0, 8)
              .map(({ name, character, profile_path, id }) => ({
                name,
                character,
                profile_path,
                id,
              })),
          },
        });
        info.ids.push(id);
        await sleep(150);
      }
    }
    await Promise.all(Array.from({ length: 4 }, worker));
    if (!info.ids.length) throw Error("No film details");
    info.updated = new Date().toISOString();
  } finally {
    server.kill();
  }
}
await writeFile(
  "site/index.html",
  index
    .replace(
      '<script src="app.js">',
      "<script>window.snapshot=" +
        JSON.stringify(info) +
        '</script><script src="app.js">',
    )
    .replaceAll('.js"', ".js?v=" + (process.env.GITHUB_SHA || Date.now()) + '"')
    .replace(
      'style.css"',
      "style.css?v=" + (process.env.GITHUB_SHA || Date.now()) + '"',
    ),
);
console.log("Published movie detail count:", info.ids.length);
