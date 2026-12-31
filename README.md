# CineMatch

**[Open CineMatch ↗](https://charan168.github.io/movie-recommendation-system/)** · Public demo · No sign-in required

Search movies and actors, explore new releases in India, and build a personal watchlist. CineMatch updates your recommendations as you browse.

![CineMatch desktop homepage with Interstellar and personalized picks](cinematch/screenshots/desktop.jpg)

## Community

Choose **Edit profile** to claim a unique username (3–24 letters, digits or underscores) and upload a photo. Search by @username in Members. Public photos are cropped to a square.

Add films to a list from their detail pages. Open **My diary** and publish a snapshot with a description. [Browse public lists](https://charan168.github.io/movie-recommendation-system/#Lists) or share a list link. Republish after edits or unpublish without losing the private list.

The [in-app inbox](https://charan168.github.io/movie-recommendation-system/#Notifications) shows recent follows, likes and comments from others. The bell checks for unread activity every 30 seconds while the site is visible. Removed interactions disappear from the inbox.

[Browse activity](https://charan168.github.io/movie-recommendation-system/#Community), search members and open public profiles. Sign in and select **Public profile → Edit profile** to publish a bio and up to four favorites. Choose films using the Favorite button on movie pages first. Follows, likes, comments and published reviews are public. The Following tab filters activity to people you follow. Your diary, watchlist and unselected favorites stay private.

## Movie pages and film diary

Open [Interstellar](https://charan168.github.io/movie-recommendation-system/#movie/157336) or [Hi Nanna](https://charan168.github.io/movie-recommendation-system/#movie/1068452) for a full film page. Share the link, see credits, change the watch region, and explore recommendations based on that film.

Choose **Sign in** for a Supabase account or **Browser profiles** for a device-only diary. Email verification is required. Follow the confirmation link or enter the code in the email delivered by Brevo. Signed-in libraries sync when saved and load at sign-in or refresh. Local profiles stay separate.

**Community reviews** are public. Signed-in members can publish, edit and remove their own reviews. Diary entries are never automatically published.

For browser profiles only, select the initial in the header to switch. Each has its own viewing diary, watchlist, favorites, custom lists, dated reviews, ratings and recommendation history. Profiles are local to one browser and accessible to anyone using it. Clearing browser storage removes them.

![A movie page with the theatrical poster, rating and cast](cinematch/screenshots/details.jpg)

## Public demo

Search more than **1.4 million films** by title or original title. Try `Jersey 2019` to distinguish a remake, or search in Telugu. Open a title to see **More like this** and the genres, themes, actors or language behind the picks. Filter by language or genre, and hide films you have saved or viewed.

**Choosing together?** Open *Hi Nanna*, select **Blend with another film**, then search for *Jersey*. CineMatch favors movies that share something with both selections.

The [Pages workflow](https://github.com/charan168/movie-recommendation-system/actions/workflows/pages.yml) runs every six hours. It builds a compressed index from [asaniczka’s TMDB movie dataset](https://www.kaggle.com/datasets/asaniczka/tmdb-movies-dataset-2023-930k-movies) under [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/). Search loads only the relevant parts of the index. Adult titles are excluded. Availability and ratings depend on the source snapshot. The hosted app does not query TMDB directly. Expanded details are refreshed for a curated group and the current collections. The extended catalog matches cast or director credits for over 1.1 million films using [Alan Vourch’s TMDB dataset](https://www.kaggle.com/datasets/alanvourch/tmdb-movies-daily-updates) under [Apache 2.0](cinematch/Apache-2.0.txt). Other fields fall back to credit links and trailer searches where necessary. Streaming availability is provided by JustWatch via TMDB and can change by country.

A repository Actions secret named `TMDB_KEY` refreshes homepage collections, trailers and direct TMDB recommendations for featured films. Other titles use metadata matching against the local candidate pool and popular films in the selected language. Cast search is limited to available credits. The Node version supports on-demand TMDB queries.

## Run locally

Use Node.js 24 or newer. The web app uses built-in Node modules and needs no package installation.

```sh
git clone https://github.com/charan168/movie-recommendation-system.git
cd movie-recommendation-system/cinematch
cp .env.example .env
```

Add your [TMDB API read access token or API key](https://www.themoviedb.org/settings/api) to the local `.env` file. Set either `TMDB_TOKEN` for a read token or `TMDB_KEY` for a v3 key. Keep this file private.

```sh
node server.mjs
```

Open [CineMatch on localhost](http://127.0.0.1:4176/). Without credentials you can still browse the bundled catalog. The footer reports live data availability. Restart the server after changing credentials.

## Live collections

The Node server fetches daily trends, films now playing in India, popular Indian films and top-rated titles. It caches each successful response for ten minutes. Search combines live movie results with local title and cast matches. Details favor official YouTube trailers and offer a search link when no trailer is available.

![Trending and now playing in India](cinematch/screenshots/collections.jpg)

## How recommendations work

A new profile starts with Interstellar. Up to five recent saves and views provide the next set of reference movies. The browser ranks candidates using TMDB related movies, shared genres, keywords, cast, ratings and vote counts. Saved and recently viewed movies are excluded. Match percentages are heuristic ranking scores, not predicted probabilities.

Guest watchlists and history stay in browser storage. The local Node version sends movie IDs and title queries to TMDB. Clearing site data resets your profile.

| Movie details | Mobile homepage |
| --- | --- |
| <img src="cinematch/screenshots/film-mobile.jpg" width="285" alt="Cast, rating, trailer and watchlist actions"> | <img src="cinematch/screenshots/mobile.jpg" width="200" alt="Mobile recommendations after saving a movie"> |

## Project files

- [Web app](cinematch/) includes the frontend, local API server and a catalog snapshot based on TMDB 5000. The screenshots show a live session and will differ as rankings change.
- [Original notebook](notebook86c26b4f17.ipynb) and [Streamlit prototype](app.py) remain separate from the web app. The prototype reads its v3 key from the TMDB_KEY environment variable.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and poster artwork come from [TMDB](https://www.themoviedb.org/) and their respective rights holders. Fallback image links use [Wikipedia movie data](https://github.com/Prust/wikipedia-movie-data). The hero background is generated concept artwork.
