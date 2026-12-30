(() => {
  const $ = (s) => document.querySelector(s),
    main = $("main"),
    modal = $("dialog"),
    input = $("input");
  const bookmark =
    '<svg viewBox="0 0 24 24"><path d="M5 21V5Q5 3 7 3H17Q19 3 19 5V21L12 16Z"/></svg>';
  $(".saved").innerHTML = bookmark + " Watchlist";
  const find = (t) => movies.find((m) => m.t === t);
  function add(t, y, r, minutes, g, a, d, india = false) {
    if (!find(t))
      movies.push({
        t,
        y,
        r,
        minutes,
        g: g.split("|"),
        a: a.split("|"),
        d,
        india,
        k: [],
        votes: 2000,
      });
  }
  add(
    "Dune: Part Two",
    2024,
    8.5,
    166,
    "Science Fiction|Adventure",
    "Timothée Chalamet|Zendaya|Rebecca Ferguson",
    "Paul Atreides joins Chani and the Fremen as he confronts the people who destroyed his family.",
  );
  add(
    "Arrival",
    2016,
    7.9,
    116,
    "Science Fiction|Drama",
    "Amy Adams|Jeremy Renner",
    "A linguist must decipher an alien language before fear leads to global conflict.",
  );
  add(
    "Oppenheimer",
    2023,
    8.4,
    180,
    "Drama|History",
    "Cillian Murphy|Emily Blunt|Matt Damon",
    "Physicist J. Robert Oppenheimer leads the Manhattan Project and faces the consequences of his work.",
  );
  add(
    "Blade Runner 2049",
    2017,
    8,
    164,
    "Science Fiction|Mystery",
    "Ryan Gosling|Harrison Ford",
    "A discovery sends Officer K on a search for a blade runner who vanished decades ago.",
  );
  add(
    "RRR",
    2022,
    7.8,
    187,
    "Action|Drama",
    "N. T. Rama Rao Jr.|Ram Charan",
    "Two men on opposing missions form a friendship in colonial India.",
    true,
  );
  add(
    "3 Idiots",
    2009,
    8.4,
    170,
    "Comedy|Drama",
    "Aamir Khan|R. Madhavan",
    "Two friends search for a college classmate who changed their perspective on success.",
    true,
  );
  const picks = [
    "Inception",
    "Dune: Part Two",
    "The Martian",
    "Arrival",
    "Oppenheimer",
    "Blade Runner 2049",
  ];
  picks.forEach((t, i) => (find(t).r = [8.8, 8.5, 8, 7.9, 8.4, 8][i]));
  Object.assign(find("Interstellar"), {
    r: 8.7,
    d: "A team of explorers travels through a wormhole in space in an attempt to ensure humanity’s survival.",
  });
  movies.forEach((m, i) => (m.id = i));
  const posters = {
    Interstellar: "gEU2QniE6E77NI6lCU6MxlNBvIx",
    "The Dark Knight": "qJ2tW6WMUDux911r6m7haRef0WH",
    "Fight Club": "pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK",
    "The Matrix": "f89U3ADr1oiB1s9GkdPOEpXUk5H",
    "The Godfather": "3bhkrj58Vtu7enYsRolD1fZdja1",
    "The Shawshank Redemption": "9cjIGRQLF0yX8a8x3p1mx0xShAz",
    "Pulp Fiction": "d5iIlFn5s0ImszYzBPb8JPIfbXD",
    "Forrest Gump": "arw2vcBveWOVZr6pxd9XTd1TdQa",
    "The Avengers": "RYMX2wcKCBAr24UyPD7xwmjaTn",
    Avatar: "kyeqWdyUXW608qlYkRqosgbbJyK",
    RRR: "nEufeZlyAOLqO2brrs0yeF1lgXO",
    "3 Idiots": "66A9MqXOyVFCssoloscw79z8Tew",
    "Baahubali: The Beginning": "9BAjt8nSSms62uOVYn1t3C3dVto",
    "Slumdog Millionaire": "5leCCi7ZF0CawAfM5Qo2ECKPprc",
    "The Lord of the Rings: The Return of the King":
      "rCzpDGLbOoPwLjy3OAm5NUPOTrC",
  };
  const slides = [
    "Interstellar",
    "Inception",
    "Dune: Part Two",
    "The Dark Knight",
  ].map(find);
  const backgrounds = [
    "hero.png",
    ...[
      "s3TBrRGB1iav7gFOCNx3H31MoES",
      "xOMo8BRK7PfcJvTgCNSN5fHr8Fu",
      "nMKdUUepR0i5zn0y1T4CsSB5chy",
    ].map((x) => "https://image.tmdb.org/t/p/original/" + x + ".jpg"),
  ];
  const trailers = ["zSWdZVtXT7E", "YoHD9XEInc0", "Way9Dexny3w", "EXeTwQWrcwY"];
  let saved = JSON.parse(localStorage.cineSaved || "[]"),
    recent = JSON.parse(localStorage.cineRecent || "[]");
  let slide = 0,
    genre = "",
    limit = 36;
  const esc = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  function route() {
    try {
      return decodeURIComponent(location.hash.slice(1)) || "Home";
    } catch {
      return "Home";
    }
  }
  function actions(m) {
    const url = m.trailer || trailers[slides.indexOf(m)];
    return (
      '<div class="actions"><a class="btn primary" target="_blank" rel="noopener" href="https://www.youtube.com/' +
      (url
        ? "watch?v=" + url
        : "results?search_query=" +
          encodeURIComponent(m.t + " " + esc(m.y) + " official trailer")) +
      '"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M4 2L21 12 4 22Z"/></svg>' +
      (url ? "Watch Trailer" : "Find Trailer") +
      '</a><button class="btn" data-save="' +
      m.id +
      '">' +
      bookmark +
      (saved.includes(m.id) ? "✓ Saved" : "+ Watchlist") +
      "</button></div>"
    );
  }
  function meta(m) {
    return (
      "<span>★ " +
      (m.r ? m.r.toFixed(1) : "NR") +
      "</span>　•　" +
      esc(m.y) +
      "　•　" +
      (m.minutes
        ? Math.floor(m.minutes / 60) + "h " + (m.minutes % 60) + "m　•　"
        : "") +
      (m === slides[0] ? "Sci-Fi, Adventure" : esc(m.g.slice(0, 2).join(", ")))
    );
  }
  function hero() {
    const m = slides[slide];
    return (
      '<div class="hero" style="background-image:linear-gradient(90deg,#0009,transparent 65%),url(' +
      backgrounds[slide] +
      ')"><strong>FEATURED TODAY</strong><h1>' +
      m.t +
      "</h1>" +
      meta(m) +
      "<p>" +
      esc(m.d) +
      "</p>" +
      actions(m) +
      '<div class="dots">' +
      slides
        .map(
          (v, i) =>
            '<button aria-label="' +
            v.t +
            '" class="' +
            (i === slide ? "active" : "") +
            '" data-slide="' +
            i +
            '"></button>',
        )
        .join("") +
      "</div></div>"
    );
  }
  const unique = (a) => [...new Set(a.filter(Boolean))];
  const top = movies
    .filter((m) => m.votes >= 1000)
    .sort((a, b) => b.r - a.r || b.votes - a.votes);
  const popular = unique([
    ...[
      "The Dark Knight",
      "Avatar",
      "The Avengers",
      "The Matrix",
      "Fight Club",
      "Interstellar",
    ].map(find),
    ...movies,
  ]);
  const india = unique([
    ...[
      "RRR",
      "3 Idiots",
      "Baahubali: The Beginning",
      "Slumdog Millionaire",
      "My Name Is Khan",
      "The Lunchbox",
    ].map(find),
    ...movies.filter((m) => m.india),
  ]);
  const moods = {
    Happy: "Comedy",
    Thrilling: "Thriller",
    Romantic: "Romance",
    Emotional: "Drama",
    "Mind-bending": "Science Fiction",
  };
  const byTMDB = new Map();
  movies.forEach((m, i) => {
    m.tmdb = ids[i];
    byTMDB.set(m.tmdb, m);
  });
  const live = {},
    genres = new Map(),
    pending = new Map();
  let remoteResults = [],
    timer,
    queryVersion = 0;
  function restore(name, legacy) {
    const records = JSON.parse(localStorage.getItem(name) || "null");
    if (!records) return legacy.filter((i) => movies[i]);
    return records.map((record) => {
      let m = byTMDB.get(record.tmdb);
      if (!m) {
        m = { ...record, id: movies.length };
        movies.push(m);
        byTMDB.set(m.tmdb, m);
      }
      return m.id;
    });
  }
  saved = restore("watchV2", saved);
  recent = restore("recentV2", recent);
  function persist() {
    for (const [key, list] of [
      ["watchV2", saved],
      ["recentV2", recent],
    ]) {
      localStorage.setItem(
        key,
        JSON.stringify(
          list.map((i) => {
            const { related, loaded, ...rest } = movies[i];
            return rest;
          }),
        ),
      );
    }
  }
  // Pages has no runtime server. Fetch only the compressed shards needed for this query.
  const library = window.snapshot
    ? fetch("./library/info.json")
        .then((r) => r.json())
        .catch(() => null)
    : null;
  const cache = new Map();
  const normal = (s) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
  async function shard(id) {
    const info = await library;
    if (!info) return [];
    if (!cache.has(id)) {
      if (cache.size >= 10) cache.delete(cache.keys().next().value);
      cache.set(
        id,
        fetch("./library/" + id + ".gz?v=" + info.version)
          .then(async (r) => {
            if (!r.ok) throw Error("Unavailable");
            const data = await r.arrayBuffer();
            if (new Uint8Array(data)[0] === 91)
              return JSON.parse(new TextDecoder().decode(data));
            return new Response(
              new Blob([data])
                .stream()
                .pipeThrough(new DecompressionStream("gzip")),
            ).json();
          })
          .catch((e) => {
            cache.delete(id);
            throw e;
          }),
      );
    }
    return cache.get(id);
  }
  function convert([
    id,
    title,
    original_title,
    release_date,
    vote_average,
    vote_count,
    original_language,
    poster_path,
    genreText,
    runtime,
    keywords,
    overview,
  ]) {
    return {
      id,
      title,
      original_title,
      release_date,
      vote_average,
      vote_count,
      original_language,
      poster_path,
      genres: genreText
        .split(", ")
        .filter(Boolean)
        .map((name) => ({ name })),
      runtime,
      keywords: keywords
        ? { keywords: keywords.split(", ").map((name) => ({ name })) }
        : undefined,
      overview,
      indexed: true,
    };
  }
  async function indexedSearch(q, page) {
    const info = await library;
    if (!info) throw Error("Index unavailable");
    const term = normal(q),
      words = term.split(" "),
      longest = (
        words.length > 1 && /^\d{4}$/.test(words.at(-1))
          ? words.slice(0, -1)
          : words
      ).reduce((a, b) => (a.length >= b.length ? a : b));
    const chars = Array.from(longest);
    const key = chars.length
      ? (chars[0].codePointAt(0) * 31 + (chars[1]?.codePointAt(0) || 0)) % 1024
      : 0;
    const rows = info.keys.includes(key) ? await shard("s" + key) : [];
    const matches = [];
    for (const row of rows) {
      const title = normal(row[1]),
        alt = normal(row[2]);
      const text = title + " " + alt + " " + row[3];
      if (term ? words.every((w) => text.includes(w)) : row[1] === q)
        matches.push({
          row,
          priority:
            title === term || alt === term
              ? 3
              : title.startsWith(term) || alt.startsWith(term)
                ? 2
                : 1,
        });
    }
    matches.sort((a, b) => b.priority - a.priority || b.row[5] - a.row[5]);
    return {
      results: matches
        .slice((page - 1) * 40, page * 40)
        .map((x) => convert(x.row)),
      total_pages: Math.ceil(matches.length / 40),
    };
  }
  async function indexedMovie(id) {
    const row = (await shard("d" + (id % 2048))).find((v) => v[0] === id);
    if (!row) throw Error("Missing detail");
    const result = convert(row);
    if ((await library).languages.includes(row[6])) {
      const pool = await shard(row[6]);
      for (const candidate of pool)
        if (!byTMDB.has(candidate[0])) merge(convert(candidate));
    }
    return result;
  }

  async function api(path) {
    const snapshot = window.snapshot;
    if (snapshot && path.startsWith("search?")) {
      const params = new URLSearchParams(path.split("?")[1]);
      return indexedSearch(params.get("q"), Number(params.get("page") || 1));
    }
    if (
      snapshot &&
      path.startsWith("movie/") &&
      !snapshot.ids.includes(Number(path.slice(6)))
    )
      return indexedMovie(Number(path.slice(6)));
    if (snapshot && !snapshot.updated) throw Error("Unavailable");
    const r = await fetch(
      snapshot ? "./api/" + path + ".json" : "/api/" + path,
    );
    if (!r.ok) throw Error("Unavailable");
    return r.json();
  }
  function merge(x) {
    let m = byTMDB.get(x.id);
    if (x.indexed && m?.loaded) return m;
    if (!m) {
      m = { id: movies.length, tmdb: x.id, k: [], a: [], g: [], minutes: 0 };
      movies.push(m);
      byTMDB.set(x.id, m);
    }
    Object.assign(m, {
      t: x.title,
      lang: x.original_language || m.lang,
      y: (x.release_date || "").slice(0, 4),
      r: x.vote_average || 0,
      votes: x.vote_count || 0,
      d: x.overview || m.d || "",
      live: !x.indexed,
    });
    if (x.poster_path)
      m.poster = "https://image.tmdb.org/t/p/w500" + x.poster_path;
    if (x.genres) m.g = x.genres.map((v) => v.name);
    else if (genres.size && x.genre_ids)
      m.g = x.genre_ids.map((id) => genres.get(id)).filter(Boolean);
    if (x.runtime) m.minutes = x.runtime;
    if (x.credits) m.a = x.credits.cast.slice(0, 8).map((v) => v.name);
    if (x.keywords) m.k = x.keywords.keywords.map((v) => v.name);
    if (x.videos)
      m.trailer = x.videos.results
        .filter(
          (v) =>
            v.site === "YouTube" &&
            v.type === "Trailer" &&
            /^[\w-]{11}$/.test(v.key),
        )
        .sort((a, b) => Number(b.official) - Number(a.official))[0]?.key;
    return m;
  }
  const results = (data) =>
    data.results.filter((x) => !x.adult && x.title).map(merge);
  function enrich(m) {
    if (m.loaded) return Promise.resolve();
    if (!pending.has(m.tmdb))
      pending.set(
        m.tmdb,
        api("movie/" + m.tmdb)
          .then((x) => {
            merge(x);
            m.related = unique([
              ...results(x.recommendations || { results: [] }),
              ...results(x.similar || { results: [] }),
            ]);
            m.loaded = true;
          })
          .catch(() => {})
          .finally(() => pending.delete(m.tmdb)),
      );
    return pending.get(m.tmdb);
  }
  const seeds = () =>
    [...new Set([...saved.slice(0, 3), ...recent, ...saved])]
      .slice(0, 5)
      .map((i) => movies[i]);
  async function start() {
    try {
      for (const g of (await api("genres")).genres) genres.set(g.id, g.name);
    } catch {}
    await Promise.allSettled(
      ["trending", "latest", "top", "india"].map(async (k) => {
        const list = results(await api(k));
        if (list.length) live[k] = list;
      }),
    );
    render();
    await Promise.all(unique([...seeds(), ...slides]).map(enrich));
    persist();
    render();
  }
  function recommendations() {
    const profile = seeds();
    const sources = profile.length ? profile : [slides[0]];
    const seen = new Set([...saved, ...recent]);
    const matches = new Map();
    const candidates = unique([
      ...sources.flatMap((s) => s.related || []),
      ...(live.trending || []),
      ...(live.top || []),
      ...(live.latest || []),
      ...(live.india || []),
      ...movies,
    ]);
    const items = candidates
      .filter((m) => !seen.has(m.id) && !sources.includes(m))
      .map((m) => {
        const scores = sources.map((s) => {
          const overlap = (a, b) => a.filter((v) => b.includes(v)).length;
          const rank = s.related?.indexOf(m) ?? -1;
          return (
            (rank >= 0 ? 35 - rank * 0.6 : 0) +
            (30 * overlap(m.g, s.g)) / Math.max(1, m.g.length, s.g.length) +
            Math.min(18, overlap(m.k, s.k) * 4) +
            Math.min(10, overlap(m.a, s.a) * 5)
          );
        });
        const best = Math.max(...scores);
        const score =
          best * 0.8 +
          (scores.reduce((a, b) => a + b, 0) / scores.length) * 0.2 +
          Math.min(10, (m.r * Math.log10(1 + m.votes)) / 4) +
          (m.live ? 6 : 0);
        if (best) matches.set(m, Math.min(99, Math.round(score)));
        return { m, score };
      })
      .sort((a, b) => b.score - a.score)
      .map((v) => v.m);
    return { items, matches };
  }
  function tile(m, matches) {
    const i = picks.indexOf(m.t),
      on = saved.includes(m.id),
      score = matches?.get(m);
    const art =
      i >= 0 && !m.poster
        ? '<div class="art" style="--x:' +
          [52, 299, 546, 794, 1041, 1273][i] / 13.06 +
          '%"></div>'
        : "<b>" +
          esc(m.t) +
          '</b><img loading="lazy" alt="" data-id="' +
          m.id +
          '">';
    return (
      '<article><button class="tile" data-detail="' +
      m.id +
      '"><div class="poster">' +
      art +
      (score ? '<div class="match">' + score + "% Match</div>" : "") +
      "</div><b>" +
      esc(m.t) +
      "</b><small><span>★ " +
      (m.r ? m.r.toFixed(1) : "NR") +
      "</span>　•　" +
      esc(m.y) +
      '</small></button><button class="mark ' +
      (on ? "active" : "") +
      '" aria-label="Watchlist for ' +
      esc(m.t) +
      '" aria-pressed="' +
      on +
      '" data-save="' +
      m.id +
      '">' +
      bookmark +
      "</button></article>"
    );
  }
  function row(title, list, full = false, matches) {
    return (
      "<section><h2>" +
      esc(title) +
      (full
        ? ""
        : '<a class="more" href="#' +
          encodeURIComponent(title) +
          '">View all  ›</a>') +
      '</h2><div class="grid">' +
      list
        .slice(0, full ? limit : 6)
        .map((m) => tile(m, matches))
        .join("") +
      "</div>" +
      (!list.length
        ? "<p>" +
          (title === "Watchlist"
            ? "Bookmark a movie to save it here."
            : "No movies found.") +
          "</p>"
        : "") +
      (full && list.length > limit
        ? '<button class="btn" id="more">Show more</button>'
        : "") +
      "</section>"
    );
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach(async (entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target,
          m = movies[img.dataset.id];
        observer.unobserve(img);
        img.onerror = () => img.remove();
        if (m.poster) {
          img.src = m.poster;
          return;
        }
        if (posters[m.t]) {
          img.src = "https://image.tmdb.org/t/p/w500/" + posters[m.t] + ".jpg";
          return;
        }
        try {
          for (const suffix of [" (" + esc(m.y) + " film)", " (film)", ""]) {
            const res = await fetch(
              "https://en.wikipedia.org/api/rest_v1/page/summary/" +
                encodeURIComponent((m.t + suffix).replaceAll(" ", "_")),
            );
            if (!res.ok) continue;
            const data = await res.json();
            if (data.thumbnail && /film|movie/i.test(data.description || "")) {
              img.src = data.thumbnail.source;
              return;
            }
          }
        } catch {}
        img.remove();
      }),
    { rootMargin: "200px" },
  );
  function render() {
    observer.disconnect();
    const page = route(),
      q = input.value.trim().toLowerCase(),
      rec = recommendations();
    document
      .querySelectorAll("header a")
      .forEach((a) =>
        a.classList.toggle(
          "active",
          !q && decodeURIComponent(a.hash) === "#" + page,
        ),
      );
    const trending = live.trending || popular,
      ranked = live.top || top,
      regional = live.india || india;
    const explore = unique([
      ...trending,
      ...(live.latest || []),
      ...ranked,
      ...regional,
      ...popular,
      ...movies,
    ]);
    const current = Object.keys(live).length;
    $("#status").textContent =
      current === 4
        ? window.snapshot
          ? "TMDB updated " + new Date(window.snapshot.updated).toLocaleString()
          : "Live TMDB collections"
        : current
          ? "Some collections use the local catalog"
          : "Local catalog · Live collections unavailable";
    if (window.snapshot && window.snapshot.count)
      $("#status").textContent +=
        " · " + window.snapshot.count.toLocaleString() + " indexed films";
    const lists = {
      "Now Playing in India": live.latest || [],
      "Recommended for You": rec.items,
      "Trending Now": trending,
      "Popular in India": regional,
      "Top Rated": ranked,
      "Recently Viewed": recent.map((i) => movies[i]),
      Watchlist: saved.map((i) => movies[i]),
      Explore: explore,
    };
    const tools =
      '<div class="tools">' +
      Object.keys(moods)
        .map((s) => '<a class="btn" href="#' + s + '">' + s + "</a>")
        .join("") +
      '<button class="btn primary" id="random">Surprise Me</button></div>';
    if (q)
      main.innerHTML = row(
        "Search results",
        unique([
          ...remoteResults,
          ...movies
            .filter((m) =>
              [m.t, ...m.a].some((v) => v.toLowerCase().includes(q)),
            )
            .sort(
              (a, b) =>
                Number(b.t.toLowerCase().startsWith(q)) -
                Number(a.t.toLowerCase().startsWith(q)),
            ),
        ]),
        true,
      );
    else if (page === "Home")
      main.innerHTML =
        hero() +
        row("Recommended for You", rec.items, false, rec.matches) +
        row("Trending Now", trending) +
        (live.latest ? row("Now Playing in India", live.latest) : "") +
        tools +
        row("Popular in India", regional) +
        row("Top Rated", ranked) +
        (recent.length ? row("Recently Viewed", lists["Recently Viewed"]) : "");
    else {
      const list = Object.hasOwn(moods, page)
        ? explore.filter((m) => m.g.includes(moods[page]))
        : Object.hasOwn(lists, page)
          ? lists[page]
          : [];
      main.innerHTML =
        tools +
        '<div class="tools"><select aria-label="Genre"><option value="">All genres</option>' +
        unique(movies.flatMap((m) => m.g))
          .sort()
          .map(
            (g) =>
              "<option " +
              (genre === g ? "selected" : "") +
              ">" +
              esc(g) +
              "</option>",
          )
          .join("") +
        "</select></div>" +
        row(
          page,
          list.filter((m) => !genre || m.g.includes(genre)),
          true,
          page === "Recommended for You" ? rec.matches : null,
        );
      $("select").onchange = (e) => {
        genre = e.target.value;
        limit = 36;
        render();
      };
    }
    if (blend)
      main.insertAdjacentHTML(
        "afterbegin",
        '<button id="blendHint">Pick a second film to blend with ' +
          esc(blend.t) +
          " · Cancel ×</button>",
      );
    if (q && searchMessage)
      main.insertAdjacentHTML(
        "afterbegin",
        '<div class="searchState">' + esc(searchMessage) + "</div>",
      );
    if (q && morePage < remotePages)
      main.insertAdjacentHTML(
        "beforeend",
        '<button class="btn" id="searchMore">More title results</button>',
      );
    if (modal.open) observeDialog();
    main.querySelectorAll("img").forEach((img) => observer.observe(img));
  }
  function show(html) {
    modal.innerHTML =
      '<button class="close" aria-label="Close">×</button>' + html;
    if (!modal.open) modal.showModal();
  }
  let searchMessage = "",
    blend = null,
    filterGenre = "",
    filterLang = "",
    omitWatched = true,
    morePage = 1,
    remotePages = 0;
  const overlap = (a, b) => a.filter((v) => b.includes(v));
  function similarity(source, m) {
    const rank = source.related?.indexOf(m) ?? -1;
    const common = overlap(source.g, m.g),
      themes = overlap(source.k, m.k),
      actors = overlap(source.a, m.a);
    const language = source.lang && source.lang === m.lang;
    const score =
      (rank >= 0 ? 42 - Math.min(25, rank * 0.7) : 0) +
      (30 * common.length) / Math.max(1, source.g.length, m.g.length) +
      Math.min(24, themes.length * 9) +
      Math.min(15, actors.length * 6) +
      (language ? 12 : 0);
    const reason = [
      rank >= 0 ? "TMDB pick" : "",
      ...themes.slice(0, 2),
      ...actors.slice(0, 1),
      ...common,
      language && common.length
        ? new Intl.DisplayNames(["en"], { type: "language" }).of(m.lang)
        : "",
    ]
      .filter(Boolean)
      .slice(0, 3)
      .join(" · ");
    return { score, reason };
  }
  function panel(m) {
    const pair = blend && blend !== m ? blend : null;
    const excluded = new Set(omitWatched ? [...recent, ...saved] : []);
    const rows = movies
      .filter((v) => v !== m && v !== pair && !excluded.has(v.id))
      .map((v) => {
        const a = similarity(m, v),
          b = pair ? similarity(pair, v) : a;
        const score =
          Math.min(a.score, b.score) * 0.6 +
          (a.score + b.score) * 0.2 +
          v.r * Math.min(1, Math.log10(v.votes + 1) / 3) +
          (v.poster ? 4 : 0);
        return {
          v,
          score,
          why: pair ? [a.reason, b.reason].join(" / ") : a.reason,
          ok: a.reason && b.reason,
        };
      })
      .filter((x) => x.ok)
      .sort((a, b) => b.score - a.score);
    function select(key, label, options, value) {
      return (
        '<select aria-label="' +
        label +
        '" data-filter="' +
        key +
        '"><option value="">' +
        label +
        "</option>" +
        unique(options)
          .sort()
          .map(
            (o) =>
              "<option " +
              (o === value ? "selected" : "") +
              ' value="' +
              esc(o) +
              '">' +
              esc(
                key === "lang"
                  ? new Intl.DisplayNames(["en"], { type: "language" }).of(o)
                  : o,
              ) +
              "</option>",
          )
          .join("") +
        "</select>"
      );
    }
    const picks = rows
      .filter(
        ({ v }) =>
          (!filterLang || v.lang === filterLang) &&
          (!filterGenre || v.g.includes(filterGenre)),
      )
      .slice(0, 12);
    return (
      '<div class="related"><h3>' +
      (pair
        ? "Between " + esc(pair.t) + " and " + esc(m.t)
        : "More like " + esc(m.t)) +
      '</h3><div class="controls">' +
      select(
        "genre",
        "All genres",
        rows.flatMap((x) => x.v.g),
        filterGenre,
      ) +
      select(
        "lang",
        "All languages",
        rows.map((x) => x.v.lang),
        filterLang,
      ) +
      '<button id="omit" aria-pressed="' +
      omitWatched +
      '">' +
      (omitWatched ? "✓ " : "") +
      'Hide saved & viewed</button><button id="blend">' +
      (blend ? "Clear blend" : "Blend with another film") +
      '</button></div><div class="similar">' +
      (picks
        .map(
          ({ v, why }) =>
            "<div>" + tile(v) + "<small>" + esc(why) + "</small></div>",
        )
        .join("") || "<p>No matches here. Try another filter or film.</p>") +
      "</div></div>"
    );
  }
  function observeDialog() {
    modal.querySelectorAll("img").forEach((img) => observer.observe(img));
  }
  function refreshPanel() {
    const m = movies[modal.dataset.movie];
    modal.querySelector(".related").outerHTML = panel(m);
    observeDialog();
  }
  modal.onchange = (e) => {
    if (e.target.dataset.filter === "genre") filterGenre = e.target.value;
    if (e.target.dataset.filter === "lang") filterLang = e.target.value;
    refreshPanel();
  };

  function details(m) {
    if (modal.dataset.movie !== String(m.id)) {
      filterGenre = filterLang = "";
      modal.scrollTop = 0;
    }

    recent = unique([m, ...recent.map((i) => movies[i])])
      .slice(0, 36)
      .map((v) => v.id);
    persist();
    if (!m.loaded)
      enrich(m).then(() => {
        if (m.loaded && modal.open && modal.dataset.movie === String(m.id))
          details(m);
      });
    modal.dataset.movie = m.id;
    show(
      "<h2>" +
        esc(m.t) +
        "</h2>" +
        meta(m) +
        "<p>" +
        esc(m.d) +
        "</p><p>" +
        (m.a.length ? "<span>Cast</span> " : "") +
        esc(m.a.slice(0, 5).join(", ")) +
        "</p>" +
        actions(m) +
        panel(m),
    );
    observeDialog();
  }
  modal.onclose = () => {
    delete modal.dataset.movie;
    render();
  };
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button,a");
    if (!b) return;
    const d = b.dataset;
    if (b.id === "omit") {
      omitWatched = !omitWatched;
      refreshPanel();
    }
    if (b.id === "blendHint") {
      blend = null;
      render();
    }
    if (b.id === "blend") {
      if (blend) {
        blend = null;
        refreshPanel();
      } else {
        blend = movies[modal.dataset.movie];
        modal.close();
        input.value = "";
        render();
        scrollTo(0, 0);
        input.focus();
      }
    }
    if (b.id === "searchMore")
      loadTitles(input.value.trim(), queryVersion, morePage + 1);

    if (b.closest("header") && b.hash) {
      input.value = "";
      if (decodeURIComponent(b.hash.slice(1)) === route()) reset();
    }
    if (d.slide !== undefined) {
      slide = +d.slide;
      render();
    }
    if (d.detail !== undefined) details(movies[d.detail]);
    if (d.save !== undefined) {
      const id = +d.save;
      saved = saved.includes(id)
        ? saved.filter((v) => v !== id)
        : [id, ...saved];
      persist();
      if (saved.includes(id)) enrich(movies[id]).then(render);
      if (modal.open) details(movies[id]);
      else render();
    }
    if (b.id === "more") {
      limit += 36;
      render();
    }
    if (b.id === "random")
      details(movies[Math.floor(Math.random() * movies.length)]);
    if (b.matches(".close")) modal.close();
    if (b.matches(".avatar"))
      show(
        "<h2>Your profile</h2><p>" +
          saved.length +
          " saved · " +
          recent.length +
          ' recently viewed</p><p>Saved and viewed movies shape your picks on this browser. Picks start with Interstellar. Match scores combine TMDB recommendations, genres, cast, keywords and ratings. They are ranking scores, not probabilities.</p><a class="btn" href="#Recently%20Viewed" onclick="this.closest(\'dialog\').close()">Recently Viewed</a>',
      );
  });
  function reset() {
    input.value = "";
    genre = "";
    limit = 36;
    render();
    scrollTo(0, 0);
  }
  window.onhashchange = reset;
  async function loadTitles(q, ver, page) {
    try {
      const data = await api(
        "search?q=" + encodeURIComponent(q) + "&page=" + page,
      );
      if (queryVersion === ver && input.value.trim() === q) {
        searchMessage = "";
        morePage = page;
        remotePages = data.total_pages || 1;
        remoteResults = unique([
          ...(page === 1 ? [] : remoteResults),
          ...results(data),
        ]);
        limit = Math.max(limit, remoteResults.length);
        render();
      }
    } catch {
      if (queryVersion === ver) {
        searchMessage =
          "Showing local matches. The title index could not load.";
        render();
      }
    }
  }
  input.oninput = () => {
    morePage = 1;
    remotePages = 0;
    clearTimeout(timer);
    remoteResults = [];
    const ver = ++queryVersion,
      q = input.value.trim();
    searchMessage = q ? "Searching titles…" : "";
    if (q.length)
      timer = setTimeout(() => loadTitles(q, ver, 1), q.length < 4 ? 600 : 300);
    limit = 36;
    render();
    scrollTo(0, 0);
  };
  render();
  if (library)
    library.then((info) => {
      if (info) {
        window.snapshot.count = info.count;
        input.placeholder = "Search " + info.count.toLocaleString() + " films…";
        render();
      }
    });
  start();
})();
