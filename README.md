# CineMatch

**[Open CineMatch ↗](https://charan168.github.io/movie-recommendation-system/)** · Public demo · No sign-in required

Search movies and actors, explore new releases in India, and build a personal watchlist. CineMatch updates your recommendations as you browse.

![CineMatch desktop homepage with Interstellar and personalized picks](cinematch/screenshots/desktop.jpg)

## Public demo

The GitHub Pages demo searches the bundled catalog and any published collections. Watchlists and recommendations work in your browser. The footer shows whether the site is using the local catalog or a dated TMDB snapshot.

The [Publish CineMatch workflow](https://github.com/charan168/movie-recommendation-system/actions/workflows/pages.yml) runs every six hours and on app changes. With a repository Actions secret named `TMDB_KEY`, it fetches fresh collections and featured movie details at build time. Without that secret it publishes the bundled catalog. Use the local Node app for on-demand TMDB search and details.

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

Watchlists and history stay in browser storage. The server sends movie IDs and title queries to TMDB. Clearing site data resets your profile.

| Movie details | Mobile homepage |
| --- | --- |
| <img src="cinematch/screenshots/details.jpg" width="660" alt="Cast, rating, trailer and watchlist actions"> | <img src="cinematch/screenshots/mobile.jpg" width="200" alt="Mobile recommendations after saving a movie"> |

## Project files

- [Web app](cinematch/) includes the frontend, local API server and a catalog snapshot based on TMDB 5000. The screenshots show a live session and will differ as rankings change.
- [Original notebook](notebook86c26b4f17.ipynb) and [Streamlit prototype](app.py) remain separate from the web app. The prototype reads its v3 key from the TMDB_KEY environment variable.

## Credits

This product uses the TMDB API but is not endorsed or certified by TMDB. Movie data and poster artwork come from [TMDB](https://www.themoviedb.org/) and their respective rights holders. Fallback image links use [Wikipedia movie data](https://github.com/Prust/wikipedia-movie-data). The hero background is generated concept artwork.
