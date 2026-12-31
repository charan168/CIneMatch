(async () => {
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
      ')"><strong>FEATURED TODAY</strong><h1><a href="' +
      filmPath(m) +
      '">' +
      esc(m.t) +
      "</a></h1>" +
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
  const db = window.supabase.createClient(
    "https://qibsumpvmsoepjivxuaj.supabase.co",
    "sb_publishable_20jXAfoCoQBAChN_vU5Zpg_xxxQwBhB",
  );
  const {
    data: { session },
  } = await db.auth.getSession();
  const user = session?.user;
  let revision = 0,
    cloudData = null,
    queue = Promise.resolve(),
    blocked = false;
  if (user) {
    const { data, error } = await db
      .from("libraries")
      .select("data,revision")
      .eq("owner", user.id)
      .maybeSingle();
    if (error) {
      main.innerHTML =
        '<section><h2>Library unavailable</h2><button onclick="location.reload()">Retry</button></section>';
      return;
    }
    cloudData = data?.data || {
      films: {},
      region: "IN",
      saved: [],
      recent: [],
    };
    revision = data?.revision || 0;
  }
  db.auth.onAuthStateChange((event, current) => {
    if (current?.user.id !== user?.id && event !== "INITIAL_SESSION")
      location.reload();
  });
  let lastWrite = JSON.stringify(cloudData);
  function syncLibrary() {
    const copy = JSON.stringify(journal);
    if (copy === lastWrite || blocked) return;
    lastWrite = copy;
    queue = queue
      .then(async () => {
        if (blocked) return;
        const data = JSON.parse(copy);
        const table = db.from("libraries");
        const query = revision
          ? table
              .update({ data, revision: revision + 1 })
              .eq("owner", user.id)
              .eq("revision", revision)
          : table.insert({ owner: user.id, data });
        const result = await query.select("revision").single();
        if (result.error) throw result.error;
        revision = result.data.revision;
      })
      .catch(() => {
        blocked = true;
        main.insertAdjacentHTML(
          "beforebegin",
          '<aside role="alert">Changes not saved. The network failed or your library changed elsewhere. Reload to see the saved copy.</aside>',
        );
      });
  }
  function account(signup = false) {
    if (user) {
      show(
        `<h2>${esc(profile)}</h2><p>${esc(user.email)}</p><div class="profileButtons"><a href="#member/${user.id}">Public profile</a><a href="#Diary">My diary</a><a href="#Watchlist">Watchlist</a><a href="#Recently%20Viewed">History</a><button id="logout" class="btn">Sign out</button></div>`,
      );
      $("#logout").onclick = async () => {
        await queue;
        await db.auth.signOut({ scope: "local" });
      };
      return;
    }
    show(`<form id="authForm"><h2>${signup ? "Create account" : "Sign in"}</h2>${signup ? '<label>Display name<input name="name" maxlength="32" required autocomplete="nickname"></label>' : ""}
    <label>Email<input name="email" type="email" required autocomplete="email"></label>
    <label>Password<input name="password" type="password" minlength="8" required autocomplete="${signup ? "new-password" : "current-password"}"></label>
    ${signup ? "<small>Email confirmation is required. Check your inbox for a confirmation link or code.</small>" : ""}
    <button class="btn primary">${signup ? "Create account" : "Sign in"}</button><output role="status"></output>
    <button type="button" id="toggle">${signup ? "Already registered? Sign in" : "Create account"}</button><button type="button" id="local">Browser profiles</button></form>`);
    if (!signup) {
      $("#toggle").insertAdjacentHTML(
        "afterend",
        '<button type="button" id="haveCode">Enter verification code</button>',
      );
      $("#haveCode").onclick = () =>
        verifyEmail($("#authForm input[name=email]").value);
    }
    $("#toggle").onclick = () => account(!signup);
    $("#local").onclick = profileMenu;
    $("#authForm").onsubmit = async (e) => {
      e.preventDefault();
      const f = e.target,
        values = new FormData(f),
        credentials = {
          email: values.get("email").trim(),
          password: values.get("password"),
        };
      f.querySelector(".primary").disabled = true;
      try {
        const { error } = signup
          ? await db.auth.signUp({
              ...credentials,
              options: {
                data: { display_name: values.get("name").trim() },
                emailRedirectTo: location.origin + location.pathname,
              },
            })
          : await db.auth.signInWithPassword(credentials);
        if ((signup && !error) || error?.code === "email_not_confirmed") {
          verifyEmail(credentials.email);
          return;
        }
        f.querySelector("output").textContent = error
          ? error.message
          : signup
            ? "Check your inbox for the confirmation link."
            : "Signed in";
      } catch {
        f.querySelector("output").textContent =
          "Connection failed. Please try again.";
      } finally {
        f.querySelector(".primary").disabled = false;
      }
    };
  }
  function verifyEmail(email) {
    show(
      `<form id="verifyForm"><h2>Verify your email</h2><p>Open the confirmation link in your email, or enter the code below if you received one. Check spam if it hasn’t arrived.</p><label>Email<input type="email" name="email" autocomplete="email" required value="${esc(email)}"></label><label>Verification code<input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6,10}" required></label><button class="btn primary">Verify email</button><output role="status"></output><button type="button" id="sendAgain">Resend email</button><button type="button" id="returnLogin">Back to sign in</button></form>`,
    );
    const form = $("#verifyForm");
    $("#returnLogin").onclick = () => account();
    async function submit(resend) {
      if (!form.elements.email.reportValidity()) return;
      const address = form.elements.email.value.trim();
      const output = form.querySelector("output");
      const button = resend ? $("#sendAgain") : form.querySelector(".primary");
      button.disabled = true;
      try {
        const { error } = resend
          ? await db.auth.resend({ type: "signup", email: address })
          : await db.auth.verifyOtp({
              type: "email",
              email: address,
              token: form.elements.code.value.trim(),
            });
        output.textContent = error
          ? error.message
          : resend
            ? "Check your inbox for the latest confirmation email."
            : "Verified";
      } catch {
        output.textContent = "Could not connect. Try again.";
      } finally {
        button.disabled = false;
      }
    }
    form.onsubmit = (e) => {
      e.preventDefault();
      submit(false);
    };
    $("#sendAgain").onclick = () => submit(true);
  }
  const me = user?.id;
  const memberUrl = (id) => "#member/" + id;
  const imgUrl = (url) =>
    /^https:\/\/(image\.tmdb\.org|upload\.wikimedia\.org)\//.test(url || "")
      ? esc(url)
      : "";
  const publicFilm = (id, title, poster) =>
    `<a class="filmLink" href="#movie/${Number(id)}">${imgUrl(poster) ? `<img loading="lazy" src="${imgUrl(poster)}" alt="">` : ""}<b>${esc(title || "Film #" + id)}</b></a>`;
  const handle = (id, name) =>
    `<a class="memberLink" href="${memberUrl(id)}"><i>${esc((name || "M").slice(0, 1).toUpperCase())}</i>${esc(name || "Member " + id.slice(0, 6))}</a>`;
  async function get(query) {
    const { data, error } = await query;
    if (error) throw error;
    return data;
  }
  const member = (id) =>
    get(db.from("members").select("*").eq("owner", id).maybeSingle());
  function notice(msg) {
    let n = document.createElement("aside");
    n.role = "alert";
    n.textContent = msg;
    (modal.open ? modal : main).prepend(n);
    setTimeout(() => n.remove(), 6000);
  }
  const identities = new Map();
  const safePic = (p) =>
    typeof p === "string" && /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(p)
      ? p
      : "";
  async function decorate() {
    const links = [
      ...document.querySelectorAll(".memberLink:not([data-ready])"),
    ];
    if (!links.length) return;
    const ids = unique(links.map((a) => a.hash.slice(8))).filter(
      (id) => !identities.has(id),
    );
    links.forEach((a) => (a.dataset.ready = "1"));
    if (ids.length) {
      const rows = await get(
        db.from("members").select("owner,username,photo,name").in("owner", ids),
      );
      rows.forEach((p) => identities.set(p.owner, p));
    }
    for (const link of links) {
      const person = identities.get(link.hash.slice(8));
      if (!person) continue;
      const pic = safePic(person.photo);
      link.innerHTML = `<i>${pic ? '<img src="' + pic + '" alt="">' : esc(person.name[0])}</i><div>${esc(person.name)}${person.username ? "<small>@" + esc(person.username) + "</small>" : ""}</div>`;
    }
  }
  new MutationObserver(() => decorate().catch(() => {})).observe(
    document.body,
    { subtree: true, childList: true },
  );
  async function avatarData(file) {
    if (
      !file ||
      !/^image\/(jpeg|png|webp)$/.test(file.type) ||
      file.size > 8000000
    )
      throw Error("Choose a JPEG, PNG or WebP under 8 MB.");
    const bitmap = await createImageBitmap(file);
    const canvas = document.createElement("canvas"),
      w = Math.min(bitmap.width, bitmap.height);
    canvas.width = canvas.height = 200;
    canvas
      .getContext("2d")
      .drawImage(
        bitmap,
        (bitmap.width - w) / 2,
        (bitmap.height - w) / 2,
        w,
        w,
        0,
        0,
        200,
        200,
      );
    bitmap.close();
    return canvas.toDataURL("image/jpeg", 0.84);
  }
  async function refreshBell() {
    if (!me || document.hidden) return;
    const { count, error } = await db
      .from("notifications")
      .select("*", { count: "exact", head: true })
      .eq("unread", true);
    if (!error && $("#bell"))
      $("#bell b").textContent = count ? (count > 99 ? "99+" : count) : "";
  }
  async function inbox(box) {
    if (!me) {
      box.textContent = "Sign in to view your notifications.";
      return;
    }
    const items = await get(
      db
        .from("notifications")
        .select("*")
        .order("posted", { ascending: false })
        .limit(80),
    );
    const films = unique(items.map((v) => v.movie));
    const posts = films.length
      ? await get(
          db
            .from("reviews")
            .select("movie,film_title")
            .eq("owner", me)
            .in("movie", films),
        )
      : [];
    box.innerHTML =
      `<div class="line"><h2>Notifications</h2>${items.some((x) => x.unread) ? '<button id="seen">Mark all read</button>' : ""}</div>` +
      (items
        .map(
          (x) =>
            `<div class="alertRow ${x.unread ? "unread" : ""}">${handle(x.owner)}<div>${{ like: "Liked your review", follow: "Followed you", comment: "Commented on your review" }[x.kind]} ${x.movie ? `<a href="#movie/${x.movie}">${esc(posts.find((p) => p.movie === x.movie)?.film_title || "View film")} ›</a>` : ""}${x.comment ? "<p>" + esc(x.comment) + "</p>" : ""}</div><small>${new Date(x.posted).toLocaleString()}</small></div>`,
        )
        .join("") ||
        "<p>New followers, likes and comments will appear here.</p>");
    if (box.querySelector("#seen"))
      box.querySelector("#seen").onclick = async () => {
        const { error } = await db
          .from("inbox_state")
          .upsert({ owner: me, seen: items[0].posted });
        if (error) return notice("Could not mark notifications read.");
        refreshBell();
        render();
      };
    refreshBell();
  }
  function listCards(lists) {
    return (
      '<div class="shelves">' +
      lists
        .map(
          (l) =>
            `<a class="shelf" href="#list/${l.id}"><div>${l.films
              .slice(0, 5)
              .map((f) =>
                imgUrl(f?.poster)
                  ? '<img alt="" src="' + imgUrl(f.poster) + '">'
                  : "<i>★</i>",
              )
              .join(
                "",
              )}</div><b>${esc(l.title)}</b><small>${l.films.length} films</small></a>`,
        )
        .join("") +
      "</div>"
    );
  }
  async function listPage(box, page) {
    if (page === "Lists") {
      const lists = await get(
        db
          .from("film_lists")
          .select("*")
          .order("published", { ascending: false })
          .limit(48),
      );
      box.innerHTML =
        "<h2>Public lists</h2><p>Make a list on a movie page, then publish it from your diary.</p>" +
        listCards(lists);
      return;
    }
    const list = await get(
      db.from("film_lists").select("*").eq("id", page.slice(5)).maybeSingle(),
    );
    if (!list) {
      box.textContent = "This list is no longer available.";
      return;
    }
    box.innerHTML = `<div class="profileHero"><small>PUBLIC LIST · ${list.films.length} FILMS</small><h2>${esc(list.title)}</h2>${handle(list.owner)}<p>${esc(list.description)}</p><button id="copyFilm">Copy link ↗</button> ${me === list.owner ? '<button id="hideList">Unpublish</button>' : ""}</div><div class="showcase">${list.films.map((f) => publicFilm(f?.id, f?.title, f?.poster)).join("")}</div>`;
    if (box.querySelector("#hideList"))
      box.querySelector("#hideList").onclick = async () => {
        const { error } = await db
          .from("film_lists")
          .delete()
          .eq("id", list.id)
          .eq("owner", me);
        if (error) notice("Could not unpublish.");
        else location.hash = "Diary";
      };
  }
  async function publishList(name) {
    const films = Object.values(journal.films)
      .filter((e) => e.lists.includes(name))
      .map(({ movie: m }) => ({
        id: m.tmdb,
        title: m.t,
        poster: m.poster || "",
      }));
    if (films.length > 200)
      return notice("Public lists support up to 200 films.");
    const old = await get(
      db
        .from("film_lists")
        .select("description")
        .eq("owner", me)
        .eq("title", name)
        .maybeSingle(),
    );
    show(
      `<form id="shareList"><h2>${esc(name)}</h2><p>Share these ${films.length} films publicly. Your diary notes stay private. Publish again after changing the list.</p><label>Description<textarea name="description" maxlength="500">${esc(old?.description || "")}</textarea></label><button class="btn primary">${old ? "Update" : "Publish"} public list</button><output></output></form>`,
    );
    $("#shareList").onsubmit = async (e) => {
      e.preventDefault();
      const { data, error } = await db
        .from("film_lists")
        .upsert(
          {
            owner: me,
            title: name,
            films,
            description: e.target.elements.description.value,
            published: new Date().toISOString(),
          },
          { onConflict: "owner,title" },
        )
        .select("id")
        .single();
      if (error) e.target.querySelector("output").textContent = error.message;
      else {
        modal.close();
        location.hash = "list/" + data.id;
      }
    };
  }

  async function profileEditor() {
    const old = await member(me);
    const options = new Map((old?.favorites || []).map((f) => [f.id, f]));
    for (const entry of Object.values(journal.films).filter(
      (e) => e.favorite,
    )) {
      const m = entry.movie;
      options.set(m.tmdb, { id: m.tmdb, title: m.t, poster: m.poster || "" });
    }
    show(
      `<form id="memberForm"><h2>Edit public profile</h2><div class="photoEdit"><img id="portrait" alt="Preview" hidden><label>Profile photo<input type="file" accept="image/jpeg,image/png,image/webp" id="photo"></label><button type="button" id="clearPhoto">Remove photo</button></div><label>Username<input name="username" required minlength="3" maxlength="24" pattern="[a-zA-Z0-9_]{3,24}" placeholder="letters, numbers and underscores" value="${esc(old?.username || "")}"></label><label>Display name<input name="name" required maxlength="32" value="${esc(old?.name || profile)}"></label><label>Bio<textarea name="bio" maxlength="240">${esc(old?.bio || "")}</textarea></label><b>Public favorites · up to four</b><small>Mark favorites on movie pages, then choose which ones to share. Your watchlist and diary stay private.</small>${[...options.values()].map((f) => `<label><input type="checkbox" name="pick" value="${Number(f.id)}" ${old?.favorites.some((v) => v.id === f.id) ? "checked" : ""}>${esc(f.title)}</label>`).join("")}<button class="btn primary">Save public profile</button><output></output></form>`,
    );
    let photo = safePic(old?.photo);
    function preview() {
      const img = $("#portrait");
      img.hidden = !photo;
      if (photo) img.src = photo;
    }
    preview();
    $("#clearPhoto").onclick = () => {
      photo = "";
      $("#photo").value = "";
      preview();
    };
    $("#photo").onchange = async (e) => {
      const btn = $("#memberForm .primary");
      btn.disabled = true;
      try {
        photo = await avatarData(e.target.files[0]);
        preview();
      } catch (err) {
        notice(err.message);
      } finally {
        btn.disabled = false;
      }
    };
    $("#memberForm").onsubmit = async (e) => {
      e.preventDefault();
      const form = e.target,
        f = new FormData(form),
        favorites = f.getAll("pick").map((id) => options.get(Number(id)));
      if (favorites.length > 4) {
        form.querySelector("output").textContent = "Choose up to four films.";
        return;
      }
      const { error } = await db.from("members").upsert({
        owner: me,
        name: f.get("name").trim(),
        username: f.get("username").toLowerCase(),
        photo: photo || null,
        bio: f.get("bio").trim(),
        favorites,
      });
      if (error)
        form.querySelector("output").textContent =
          error.code === "23505" ? "That username is taken." : error.message;
      else {
        modal.close();
        identities.delete(me);
        avatar.style.backgroundImage = photo ? "url(" + photo + ")" : "";
        avatar.textContent = photo ? "" : profile[0];
        location.hash = memberUrl(me);
      }
    };
  }
  function postCard(r, showFilm = true) {
    return `<div class="publicPost">${showFilm ? publicFilm(r.movie, r.film_title, r.poster) : ""}<div class="postLine">${handle(r.owner, r.author)} <span>${r.rating ? "★ " + Number(r.rating) + "/10" : ""}</span><small>${new Date(r.posted).toLocaleDateString()}</small></div><p>${esc(r.body)}</p><div class="responses" data-owner="${r.owner}" data-film="${r.movie}"></div></div>`;
  }
  async function responses(box, expand = false) {
    const { owner: reviewer, film } = box.dataset,
      movie = Number(film);
    const query = (table) =>
      db.from(table).select("*").match({ reviewer, movie });
    const [likes, replies] = await Promise.all([
      get(query("hearts")),
      get(query("replies").order("posted")),
    ]);
    if (!box.isConnected) return;
    const liked = likes.some((l) => l.owner === me);
    box.innerHTML = `<button class="heart" aria-pressed="${liked}">${liked ? "♥ Liked" : "♡ Like"} · ${likes.length}</button><button class="discuss">Comments · ${replies.length}</button><div class="thread" hidden></div>`;
    const thread = box.querySelector(".thread");
    const action = async (query, open) => {
      try {
        await get(query);
        await responses(box, open);
      } catch {
        notice("Could not save. Please retry.");
      }
    };
    box.querySelector(".heart").onclick = () => {
      if (!me) return account();
      const key = { owner: me, reviewer, movie };
      const t = db.from("hearts");
      action(liked ? t.delete().match(key) : t.insert(key), !thread.hidden);
    };
    const toggle = async () => {
      thread.hidden = !thread.hidden;
      if (thread.hidden) return;
      const people = replies.length
        ? await get(
            db
              .from("members")
              .select("owner,name")
              .in("owner", unique(replies.map((c) => c.owner))),
          )
        : [];
      thread.innerHTML =
        replies
          .map(
            (c) =>
              `<div class="reply">${handle(c.owner, people.find((x) => x.owner === c.owner)?.name)}<p>${esc(c.body)}</p>${c.owner === me ? `<button data-remove="${c.id}">Delete comment</button>` : ""}</div>`,
          )
          .join("") +
        `<form><input aria-label="Public comment" name="body" required maxlength="1000" placeholder="Add a public comment"><button class="btn primary">Post</button></form>`;
      thread
        .querySelectorAll("[data-remove]")
        .forEach(
          (b) =>
            (b.onclick = () =>
              action(
                db.from("replies").delete().eq("id", b.dataset.remove),
                true,
              )),
        );
      thread.querySelector("form").onsubmit = (e) => {
        e.preventDefault();
        if (!me) return account();
        let body = e.target.elements.body.value.trim();
        if (body) {
          e.target.querySelector("button").disabled = true;
          action(
            db.from("replies").insert({ owner: me, reviewer, movie, body }),
            true,
          );
        }
      };
    };
    box.querySelector(".discuss").onclick = toggle;
    if (expand) await toggle();
  }
  function wire(box) {
    box
      .querySelectorAll(".responses")
      .forEach((el) =>
        responses(el).catch(() => (el.textContent = "Reactions unavailable")),
      );
  }
  async function socialPage(page) {
    const id = page.startsWith("member/") ? page.slice(7) : null;
    const following = page === "Following";
    main.innerHTML = `<section class="social"><div class="socialNav"><a href="#Community">Everyone</a><a href="#Following">Following</a><a href="#Members">Members</a><a href="#Lists">Lists</a>${me ? `<a href="${memberUrl(me)}">My profile</a>` : '<button id="join">Sign in</button>'}</div><div id="stream">Loading…</div></section>`;
    const box = $("#stream");
    if ($("#join")) $("#join").onclick = () => account();
    document
      .querySelectorAll("header nav a,.socialNav a")
      .forEach((a) =>
        a.classList.toggle(
          "active",
          a.hash === "#" + page ||
            (a.hash === "#Community" && a.closest("header")),
        ),
      );
    try {
      if (page === "Notifications") return await inbox(box);
      if (page === "Lists" || page.startsWith("list/"))
        return await listPage(box, page);
      if (id) {
        const published = await get(
          db
            .from("film_lists")
            .select("*")
            .eq("owner", id)
            .order("published", { ascending: false }),
        );
        const [person, posts, followers, follows] = await Promise.all([
          member(id),
          get(
            db
              .from("reviews")
              .select("*")
              .eq("owner", id)
              .order("posted", { ascending: false }),
          ),
          get(db.from("follows").select("owner").eq("target", id)),
          get(db.from("follows").select("target").eq("owner", id)),
        ]);
        const on = followers.some((f) => f.owner === me);
        const name =
          person?.name ||
          posts[0]?.author ||
          (id === me ? profile : "Member " + id.slice(0, 6));
        box.innerHTML = `<div class="profileHero"><div class="line">${handle(id, name)}<button class="btn primary" id="follow">${id === me ? "Edit profile" : on ? "Unfollow" : "Follow"}</button></div><p>${esc(person?.bio || "")}</p><div class="postLine"><b>${posts.length} reviews</b><button id="fans">${followers.length} followers</button><button id="friends">${follows.length} following</button></div></div>${person?.favorites.length ? `<h2>Favorite films</h2><div class="showcase">${person.favorites.map((f) => publicFilm(f?.id, f?.title, f?.poster)).join("")}</div>` : ""}${published.length ? "<h2>Public lists</h2>" + listCards(published) : ""}<h2>Public reviews</h2>${posts.map((r) => postCard(r)).join("") || "<p>No public reviews yet.</p>"}`;
        if (!box.isConnected) return;
        $("#follow").onclick = async () => {
          if (!me) return account();
          if (me === id) return profileEditor();
          const key = { owner: me, target: id },
            t = db.from("follows");
          const { error } = await (on ? t.delete().match(key) : t.insert(key));
          if (error) notice("Could not update follow.");
          else render();
        };
        async function connections(ids) {
          const names = ids.length
            ? await get(
                db.from("members").select("owner,name").in("owner", ids),
              )
            : [];
          show(
            "<h2>Members</h2>" +
              (ids
                .map((i) => handle(i, names.find((p) => p.owner === i)?.name))
                .join("") || "No members yet."),
          );
        }
        $("#fans").onclick = () => connections(followers.map((f) => f.owner));
        $("#friends").onclick = () => connections(follows.map((f) => f.target));
      } else if (page === "Members") {
        box.innerHTML =
          '<h2>Find members</h2><input type="search" aria-label="Find members" placeholder="Search names or @username"><div class="directory"></div>';
        const field = box.querySelector("input");
        field.oninput = async () => {
          const term = field.value;
          const list = await get(
            db
              .from("members")
              .select("owner,name")
              .ilike(
                term.startsWith("@") ? "username" : "name",
                "%" + term.replace(/^@/, "") + "%",
              )
              .order("joined", { ascending: false })
              .limit(60),
          );
          if (term === field.value)
            box.querySelector(".directory").innerHTML =
              list.map((p) => handle(p.owner, p.name)).join("") ||
              "No public profiles yet.";
        };
        await field.oninput();
      } else {
        const ids =
          following && me
            ? (
                await get(db.from("follows").select("target").eq("owner", me))
              ).map((f) => f.target)
            : [];
        let q = db
          .from("activity")
          .select("*")
          .order("posted", { ascending: false })
          .limit(30);
        const events =
          following && !ids.length
            ? []
            : await get(following ? q.in("owner", ids) : q);
        const authors = unique(events.flatMap((e) => [e.owner, e.reviewer]));
        const [people, posts] = events.length
          ? await Promise.all([
              get(db.from("members").select("owner,name").in("owner", authors)),
              get(
                db
                  .from("reviews")
                  .select("*")
                  .in("movie", unique(events.map((e) => e.movie)).concat(0))
                  .in("owner", authors),
              ),
            ])
          : [[], []];
        const who = (id) =>
          handle(
            id,
            people.find((p) => p.owner === id)?.name ||
              posts.find((p) => p.owner === id)?.author,
          );
        box.innerHTML =
          "<h2>" +
          (following ? "Following" : "Community activity") +
          "</h2>" +
          (events
            .map((e) => {
              const r = posts.find(
                (p) => p.movie === e.movie && p.owner === e.reviewer,
              );
              if (e.kind === "review" && r) return postCard(r);
              return `<div class="publicPost"><div class="postLine">${who(e.owner)} ${{ follow: "followed", comment: "commented on a review by", like: "liked a review by" }[e.kind]} ${who(e.reviewer)}<small>${new Date(e.posted).toLocaleDateString()}</small></div>${e.comment ? `<p>${esc(e.comment)}</p>` : ""}${r ? publicFilm(r.movie, r.film_title, r.poster) : ""}</div>`;
            })
            .join("") ||
            (following
              ? "Follow members to see their activity here."
              : "Public reviews, comments, likes and follows will appear here."));
      }
      if (box.isConnected) wire(box);
    } catch {
      box.textContent = "Community unavailable. Please refresh.";
    }
  }

  async function reviews(m) {
    const box = $("#community");
    if (!box) return;
    const { data, error } = await db
      .from("reviews")
      .select("*")
      .eq("movie", m.tmdb)
      .order("posted", { ascending: false })
      .limit(50);
    if (!box.isConnected) return;
    if (error) {
      box.textContent = "Reviews unavailable.";
      return;
    }
    const mine = data.find((r) => r.owner === user?.id);
    box.innerHTML =
      `<div class="line"><h2>Community reviews</h2><button class="btn" id="publish">${user ? (mine ? "Edit public review" : "Write public review") : "Sign in to review"}</button></div>` +
      (data.map((r) => postCard(r, false)).join("") ||
        "<p>No public reviews yet.</p>");
    wire(box);
    $("#publish").onclick = () => {
      if (!user) return account();
      show(
        `<form id="post"><h2>Public review</h2><small>Anyone can see this review, your display name and the rating you choose here. Diary notes stay private.</small><label>Public name<input required maxlength="32" name="author" value="${esc(mine?.author || profile)}"></label><label>Rating out of 10 (optional)<input type="number" min="1" max="10" name="rating" value="${Number(mine?.rating) || ""}"></label><textarea name="body" required maxlength="3000" aria-label="Public review">${esc(mine?.body || "")}</textarea><button class="btn primary">Publish publicly</button>${mine ? '<button type="button" id="unpublish">Remove public review</button>' : ""}<output></output></form>`,
      );
      const run = async (query) => {
        const { error } = await query;
        if (error) $("#post output").textContent = error.message;
        else modal.close();
      };
      if (mine)
        $("#unpublish").onclick = () =>
          run(
            db
              .from("reviews")
              .delete()
              .eq("owner", user.id)
              .eq("movie", m.tmdb),
          );
      $("#post").onsubmit = (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        run(
          db.from("reviews").upsert({
            owner: user.id,
            movie: m.tmdb,
            film_title: m.t.slice(0, 300),
            poster: m.poster || null,
            author: f.get("author").trim(),
            body: f.get("body").trim(),
            rating: Number(f.get("rating")) || null,
            posted: new Date().toISOString(),
          }),
        );
      };
    };
  }
  const profiles = JSON.parse(localStorage.cmProfiles || '["Guest"]');
  let profile = sessionStorage.cmProfile || "Guest";
  if (!profiles.includes(profile)) profile = "Guest";
  if (user)
    profile = String(user.user_metadata.display_name || "Member").slice(0, 32);
  const storeKey = "cm:profile:" + profile;
  const journal =
    cloudData ||
    JSON.parse(localStorage.getItem(storeKey) || '{"films":{},"region":"IN"}');
  function compact(m) {
    const { related, loaded, cast, crew, providers, ...data } = m;
    return data;
  }
  function install(records) {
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
  install(Object.values(journal.films).map((v) => v.movie));
  const guest = profile === "Guest";
  saved = journal.saved
    ? install(journal.saved)
    : guest
      ? restore("watchV2", saved)
      : [];
  recent = journal.recent
    ? install(journal.recent)
    : guest
      ? restore("recentV2", recent)
      : [];
  const watched = () =>
    Object.values(journal.films)
      .filter((v) => v.logs.length)
      .map((v) => byTMDB.get(v.movie.tmdb).id);
  function persist() {
    journal.saved = saved.map((i) => compact(movies[i]));
    journal.recent = recent.map((i) => compact(movies[i]));
    if (user) return syncLibrary();
    localStorage.setItem(storeKey, JSON.stringify(journal));
  }
  function switchTo(name) {
    sessionStorage.cmProfile = name;
    location.replace(location.pathname + location.search + "#Diary");
    location.reload();
  }
  const avatar = $(".avatar");
  if (me) {
    avatar.insertAdjacentHTML(
      "beforebegin",
      '<a id="bell" href="#Notifications" aria-label="Notifications"><svg viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 6-3 6-3 9h18c0-3-3-3-3-9M10 21h4"/></svg><b></b></a>',
    );
    refreshBell();
    setInterval(refreshBell, 30000);
    window.addEventListener("focus", refreshBell);
    member(me).then((p) => {
      if (safePic(p?.photo)) {
        avatar.style.backgroundImage = "url(" + p.photo + ")";
        avatar.textContent = "";
      }
    });
  }
  $("header nav").insertAdjacentHTML(
    "beforeend",
    '<a href="#Community">Community</a>',
  );
  avatar.textContent = profile.slice(0, 1).toUpperCase();
  avatar.title = profile + " · Profiles and diary";
  avatar.setAttribute("aria-label", avatar.title);
  if (!user) {
    avatar.textContent = "Sign in";
    avatar.classList.add("signin");
    avatar.setAttribute("aria-label", "Sign in");
  }
  function profileMenu() {
    show(`<h2>Who's watching?</h2><p>Browser profiles on this device. Anyone using this browser can switch profiles.</p><div class="profileButtons">${profiles.map((p, i) => `<button class="btn ${p === profile ? "primary" : ""}" data-switch="${i}">${esc(p)}</button>`).join("")}</div>
    <form id="createProfile"><label>New profile<input required maxlength="28" placeholder="Name"></label><button class="btn">Create & switch</button></form>
    <div class="profileButtons"><a href="#Diary">My diary</a><a href="#Watchlist">Watchlist</a><a href="#Recently%20Viewed">History</a></div>`);
    $("#createProfile").onsubmit = (e) => {
      e.preventDefault();
      const field = e.target.querySelector("input"),
        name = field.value.trim();
      if (
        !name ||
        profiles.some((p) => p.toLowerCase() === name.toLowerCase())
      ) {
        field.setCustomValidity("Enter a new profile name.");
        field.reportValidity();
        field.oninput = () => field.setCustomValidity("");
        return;
      }
      profiles.push(name);
      localStorage.cmProfiles = JSON.stringify(profiles);
      switchTo(name);
    };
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
    backdrop_path,
    imdb_id,
    tagline,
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
      backdrop_path,
      imdb_id,
      tagline,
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
    const credits = await shard("c" + (id % 1024)).catch(() => []);
    const entry = credits.find((item) => item[0] === id);
    if (entry) {
      const [, cast, director, cert] = entry;
      result.credits = {
        cast: cast.map((name) => ({ name })),
        crew: director ? [{ job: "Director", name: director }] : [],
      };
      result.cert = cert;
    }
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
    if (m?.loaded && !x.credits) return m;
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
    if (x.cert) m.cert = x.cert;
    if (x.backdrop_path) m.backdrop = x.backdrop_path;
    if (x.credits) {
      m.cast = x.credits.cast.slice(0, 8);
      m.crew = x.credits.crew;
    }
    if (x.providers || x["watch/providers"])
      m.providers = x.providers || x["watch/providers"].results;
    if (x.poster_path)
      m.poster = "https://image.tmdb.org/t/p/w500" + x.poster_path;
    if (x.genres) m.g = x.genres.map((v) => v.name);
    else if (genres.size && x.genre_ids)
      m.g = x.genre_ids.map((id) => genres.get(id)).filter(Boolean);
    if (x.runtime) m.minutes = x.runtime;
    if (x.credits?.cast?.length)
      m.a = x.credits.cast.slice(0, 8).map((v) => v.name);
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
    [
      ...new Set([
        ...Object.values(journal.films)
          .filter((e) => e.favorite || e.rating >= 8)
          .map((e) => byTMDB.get(e.movie.tmdb).id)
          .slice(-2),
        ...saved.slice(0, 2),
        ...recent,
        ...saved,
      ]),
    ]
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
    render();
  }
  function recommendations() {
    const profile = seeds();
    const sources = profile.length ? profile : [slides[0]];
    const seen = new Set([...saved, ...recent, ...watched()]);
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
    const match = route().match(/^movie\/(\d+)$/);
    if (!input.value.trim() && match) {
      openMovie(Number(match[1]));
      return;
    }
    activeFilm = null;
    document.title = "CineMatch — Movie discovery";
    observer.disconnect();
    if (
      !input.value.trim() &&
      /^(Community|Members|Following|Notifications|Lists|list\/[a-f0-9-]{36}|member\/[a-f0-9-]{36})$/.test(
        route(),
      )
    ) {
      socialPage(route());
      return;
    }
    if (!input.value.trim() && route() === "Diary") {
      diary();
      return;
    }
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
    const excluded = new Set(
      omitWatched ? [...recent, ...saved, ...watched()] : [],
    );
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
  const cdn = (path, size = "w500") =>
    /^\/[\w.-]+$/.test(path || "")
      ? "https://image.tmdb.org/t/p/" + size + path
      : "";
  const regions = {
    IN: "India",
    US: "United States",
    GB: "United Kingdom",
    CA: "Canada",
    AU: "Australia",
    DE: "Germany",
    FR: "France",
    JP: "Japan",
    KR: "South Korea",
    AE: "UAE",
    SG: "Singapore",
  };
  const external = (url, text) =>
    `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
  const movieUrl = (m) => "https://www.themoviedb.org/movie/" + m.tmdb;
  function availability(m) {
    const code = journal.region || "IN",
      data = m.providers?.[code];
    const cards = Object.entries({
      flatrate: "Stream",
      free: "Free",
      ads: "With ads",
      rent: "Rent",
      buy: "Buy",
    })
      .map(([type, label]) => {
        const group = data?.[type] || [];
        return group.length
          ? `<div class="services"><b>${label}</b>${group.map((v) => `<a target="_blank" rel="noopener" href="${movieUrl(m)}/watch?locale=${code}"><img src="${cdn(v.logo_path, "w92")}" alt="">${esc(v.provider_name)}</a>`).join("")}</div>`
          : "";
      })
      .join("");
    return `<section class="availability"><div class="line"><h2>Where to watch</h2><select id="region" aria-label="Watch region">${Object.entries(
      regions,
    )
      .map(
        ([key, name]) =>
          `<option value="${key}" ${key === code ? "selected" : ""}>${name}</option>`,
      )
      .join(
        "",
      )}</select></div>${cards || "<p>No provider listings in this snapshot. Check current availability below.</p>"}<div class="line"><small>Availability from JustWatch via TMDB</small>${external(movieUrl(m) + "/watch?locale=" + code, "Check options")}</div></section>`;
  }
  function castSection(m) {
    const people = m.cast?.length ? m.cast : m.a.map((name) => ({ name }));
    return `<section class="cast"><div class="line"><h2>Top cast</h2>${external(movieUrl(m) + "/cast", "Full credits")}</div><div class="actors">${people.map((c) => `<div>${cdn(c.profile_path) ? `<img src="${cdn(c.profile_path, "w185")}" alt="">` : `<i>${esc(c.name.slice(0, 1))}</i>`}<b>${esc(c.name)}</b><small>${esc(c.character || "")}</small></div>`).join("") || "<p>See full credits on TMDB for this title.</p>"}</div></section>`;
  }
  const filmPath = (m) => "#movie/" + m.tmdb;
  function details(m) {
    input.value = "";
    if (location.hash === filmPath(m)) reset();
    else location.hash = filmPath(m);
  }
  let activeFilm = null;
  async function openMovie(id) {
    if (activeFilm === id) return;
    activeFilm = id;
    filterGenre = filterLang = "";
    main.innerHTML = '<section class="loading">Loading film…</section>';
    let m = byTMDB.get(id);
    if (!m) {
      try {
        const x = await api("movie/" + id);
        m = merge(x);
        m.related = unique([
          ...results(x.recommendations || { results: [] }),
          ...results(x.similar || { results: [] }),
        ]);
        m.loaded = true;
      } catch {}
    } else await enrich(m);
    if (activeFilm !== id || input.value.trim() || route() !== "movie/" + id)
      return;
    if (!m) {
      main.innerHTML =
        '<section><h2>Film unavailable</h2><a href="#Home">Back to home</a></section>';
      return;
    }
    recent = [m.id, ...recent.filter((i) => i !== m.id)].slice(0, 36);
    persist();
    paintMovie(m);
    scrollTo(0, 0);
  }
  function paintMovie(m) {
    const poster =
      m.poster || (posters[m.t] ? cdn("/" + posters[m.t] + ".jpg") : "");
    const art = cdn(m.backdrop, "original") || poster;
    const entry = journal.films[m.tmdb] || {};
    const director = unique(
      (m.crew || []).filter((c) => c.job === "Director").map((c) => c.name),
    ).join(", ");
    const language = /^[a-z]{2}$/.test(m.lang)
      ? new Intl.DisplayNames(["en"], { type: "language" }).of(m.lang)
      : "";
    document.title = m.t + " · CineMatch";
    main.innerHTML = `<article class="film">
    <div class="filmhero"><img class="panorama" src="${esc(art || "data:,")}" alt="">
    <div class="filmnav"><a href="#Home">‹ Home</a><button id="copyFilm">Copy link ↗</button></div>
    <div class="feature">
    <div class="cover"><img src="${esc(poster || "data:,")}" alt="${esc(m.t)} poster"></div>
    <div class="bio"><div class="eyebrow">${esc([m.y, language, m.cert ? "US " + m.cert : "", m.minutes ? Math.floor(m.minutes / 60) + "h " + (m.minutes % 60) + "m" : ""].filter(Boolean).join("   •   "))}</div>
    <h1>${esc(m.t)}</h1>
    <div class="chips">${m.g.map((g) => "<b>" + esc(g) + "</b>").join("")}</div>
    <div class="scores"><div><small>TMDB RATING</small><b><span>★</span> ${m.r ? m.r.toFixed(1) : "NR"} <em>${m.r ? "/ 10" : ""} · ${Number(m.votes || 0).toLocaleString()} votes</em></b></div><button data-log="${m.id}"><small>YOUR RATING</small><b>☆ ${entry.rating ? entry.rating + " / 10" : "Rate"}</b></button></div>
    <p>${esc(m.d || "Synopsis unavailable.")}</p>${director ? '<div class="director">Directed by <b>' + esc(director) + "</b></div>" : ""}
    ${actions(m)}
    </div></div></div>
    <div class="personal"><button data-log="${m.id}">${entry.logs?.length ? "✓ Watched · " + entry.logs.length : "＋ Log a watch"}</button><button data-favorite="${m.id}">${entry.favorite ? "♥ Favorite" : "♡ Favorite"}</button><button data-list="${m.id}">＋ Add to list</button><a href="#Diary">My diary ›</a></div>
    ${entry.logs?.[0]?.review ? `<section class="myreview"><h2>My review</h2><p>${esc(entry.logs[0].review)}</p></section>` : ""}
    ${castSection(m)}
    ${availability(m)}<section id="community"></section>
    <section class="suggestions">${panel(m)}</section></article>`;
    reviews(m);
    main.querySelectorAll(".cover img,.panorama,.actors img").forEach((img) => {
      img.onerror = () => (img.hidden = true);
    });
    if (!m.poster && !posters[m.t])
      main.querySelector(".cover").innerHTML = "<b>" + esc(m.t) + "</b>";
    main
      .querySelectorAll(".similar img")
      .forEach((img) => observer.observe(img));
  }
  function refreshPanel() {
    const m = byTMDB.get(activeFilm);
    $(".suggestions").innerHTML = panel(m);
    main
      .querySelectorAll(".similar img")
      .forEach((img) => observer.observe(img));
  }
  main.addEventListener("change", (e) => {
    if (e.target.id === "region") {
      journal.region = e.target.value;
      persist();
      $(".availability").outerHTML = availability(byTMDB.get(activeFilm));
    }
    if (!e.target.dataset.filter) return;
    if (e.target.dataset.filter === "genre") filterGenre = e.target.value;
    if (e.target.dataset.filter === "lang") filterLang = e.target.value;
    refreshPanel();
  });
  function repaint() {
    if (activeFilm && byTMDB.has(activeFilm))
      paintMovie(byTMDB.get(activeFilm));
    else render();
  }
  function record(m) {
    return (journal.films[m.tmdb] ??= {
      movie: compact(m),
      logs: [],
      lists: [],
    });
  }
  function editLog(m, index = -1) {
    const item = journal.films[m.tmdb],
      log = item?.logs[index];
    const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
      .toISOString()
      .slice(0, 10);
    show(`<form id="logForm"><h2>${esc(m.t)}</h2>
    <label>Your rating<select name="rating"><option value="">Unrated</option>${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}" ${(log?.rating ?? item?.rating) === i + 1 ? "selected" : ""}>${i + 1} / 10</option>`).join("")}</select></label>
    <label>Watched on<input name="date" type="date" required max="${today}" value="${log?.date || today}"></label>
    <label>Private review<textarea name="review" placeholder="What stayed with you?" maxlength="3000">${esc(log?.review || "")}</textarea></label>
    <button class="btn primary">Save to diary</button>${log ? '<button type="button" id="removeLog">Remove entry</button>' : ""}</form>`);
    $("#logForm").onsubmit = (e) => {
      e.preventDefault();
      const form = new FormData(e.target),
        entry = record(m);
      const value = {
        date: form.get("date"),
        rating: Number(form.get("rating")),
        review: form.get("review").trim(),
      };
      if (index < 0) entry.logs.unshift(value);
      else entry.logs[index] = value;
      entry.rating = entry.logs[0].rating;
      saved = saved.filter((i) => i !== m.id);
      persist();
      modal.close();
    };
    if (log)
      $("#removeLog").onclick = () => {
        item.logs.splice(index, 1);
        item.rating = item.logs[0]?.rating || 0;
        persist();
        modal.close();
      };
  }
  function editLists(m) {
    const all = unique(Object.values(journal.films).flatMap((e) => e.lists));
    show(
      `<form id="listForm"><h2>My lists</h2>${all.map((n) => `<label><input type="checkbox" name="list" value="${esc(n)}" ${journal.films[m.tmdb]?.lists.includes(n) ? "checked" : ""}>${esc(n)}</label>`).join("")}<label>New list<input name="new" maxlength="60" placeholder="Weekend picks"></label><button class="btn primary">Save lists</button></form>`,
    );
    $("#listForm").onsubmit = (e) => {
      e.preventDefault();
      const f = new FormData(e.target);
      record(m).lists = unique([...f.getAll("list"), f.get("new").trim()]);
      persist();
      modal.close();
    };
  }
  function diary() {
    const entries = Object.values(journal.films);
    const logs = entries
      .flatMap((entry) =>
        entry.logs.map((log, index) => ({
          ...log,
          index,
          m: byTMDB.get(entry.movie.tmdb),
        })),
      )
      .sort((a, b) => b.date.localeCompare(a.date));
    const lists = unique(entries.flatMap((e) => e.lists));
    const favorites = entries
      .filter((e) => e.favorite)
      .map((e) => byTMDB.get(e.movie.tmdb));
    main.innerHTML =
      `<section class="diary"><h2>${esc(profile)}’s diary</h2><p>${logs.length} watches · ${favorites.length} favorites · ${lists.length} lists</p>
    ${logs.map(({ m, date, rating, review, index }) => `<div class="diaryrow"><button data-detail="${m.id}">${esc(m.t)}</button><small>${esc(date)} ${rating ? " · ★ " + rating + "/10" : ""}</small><button data-log="${m.id}" data-index="${index}">Edit</button><p>${esc(review)}</p></div>`).join("") || "Open a movie and choose Log a watch to start your diary."}</section>` +
      (favorites.length ? row("Favorites", favorites, true) : "") +
      lists
        .map(
          (name) =>
            (me
              ? '<button class="share" data-publish="' +
                esc(name) +
                '">Publish or update ' +
                esc(name) +
                " ↗</button>"
              : "") +
            row(
              name,
              entries
                .filter((e) => e.lists.includes(name))
                .map((e) => byTMDB.get(e.movie.tmdb)),
              true,
            ),
        )
        .join("");
    main.querySelectorAll("img").forEach((img) => observer.observe(img));
  }
  modal.onclose = () => repaint();
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button,a");
    if (!b) return;
    const d = b.dataset;
    if (d.publish !== undefined) publishList(d.publish);
    if (b.closest("dialog") && b.hash) modal.close();
    if (d.switch !== undefined) switchTo(profiles[d.switch]);
    if (d.log !== undefined) editLog(movies[d.log], Number(d.index ?? -1));
    if (d.favorite !== undefined) {
      const item = record(movies[d.favorite]);
      item.favorite = !item.favorite;
      persist();
      repaint();
    }
    if (d.list !== undefined) editLists(movies[d.list]);
    if (b.id === "copyFilm")
      navigator.clipboard
        .writeText(location.href)
        .then(() => (b.textContent = "Copied ✓"))
        .catch(() => (b.textContent = "Copy address from browser"));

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
        blend = byTMDB.get(activeFilm);
        location.hash = "Home";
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
      repaint();
    }
    if (b.id === "more") {
      limit += 36;
      render();
    }
    if (b.id === "random")
      details(movies[Math.floor(Math.random() * movies.length)]);
    if (b.matches(".close")) modal.close();
    if (b.matches(".avatar")) account();
  });
  function reset() {
    input.value = "";
    activeFilm = null;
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
