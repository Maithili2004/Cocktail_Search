# Cocktail Search

> A small client-side cocktail lookup app. Type a letter to list cocktails that start with that letter, view details and add favorites.

Deployed live: https://cocktail-search-rust.vercel.app

## Files

- `index.html` — main HTML page
- `script.js` — app logic (fetching, rendering, modal, favorites)
- `style.css` — styles

## Features

- Search cocktails by starting letter
- View cocktail image, ingredients and instructions in a modal
- Add/remove favorites (stored locally)

## Run locally

This is a static HTML/CSS/JS project. You can open `index.html` directly in a browser, but many browser APIs (fetch, CORS) work best when served over a local HTTP server. Example options:

Using Python 3 (PowerShell):

```powershell
# from the project root
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Using Node (http-server):

```powershell
# install once (if you have npm)
npm install -g http-server
# from project root
http-server -p 8000
# then open http://localhost:8000
```

Or use the VS Code Live Server extension and click "Live Server" on `index.html`.

## Deploy

This repo is already deployed at: https://cocktail-search-rust.vercel.app

If you want to deploy yourself, you can push the project to a GitHub repo and use Vercel or Netlify to host the static site.

## Contributing

Small, self-contained project — contributions welcome. Open an issue or a pull request with a clear description.

## License

Specify a license if you want (MIT, Apache-2.0, etc.).

---

If you want, I can also:

- commit this `README.md` for you and push to origin
- add a short `LICENSE` file
- add a one-line `index.html` title or meta improvements

Tell me which of those you'd like me to do next.
