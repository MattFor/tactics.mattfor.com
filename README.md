# Graviteam Tactics Mods Website

[![CI](https://github.com/MattFor/tactics.mattfor.com/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/MattFor/tactics.mattfor.com/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![|](https://img.shields.io/badge/-6e7681?style=flat)
[![Discord](https://img.shields.io/badge/Discord-5865F2?logo=discord&logoColor=white)](https://discord.gg/T2yNra8A9x)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-FF5E5B?logo=kofi&logoColor=white)](https://ko-fi.com/mattfor)

The website of six open-source mods for Graviteam Tactics and Steel Armor: Blaze of War, with a live list of multiplayer servers.

![Four views of tactics.mattfor.com: recordings of the mods in the game, the Multiplayer page, the features and controls of Direct Control, and the Performance comparison](docs/images/showcase.gif)

## Features

- A page for each mod: what it does, the controls, the installation and the download
- The current version of each mod, and its changelog on its page
- Pictures and short films of the real games, with a large view that the keyboard also controls
- The open servers on the start page, renewed every 15 seconds. The [hub](https://github.com/MattFor/graviteam-tactics-multiplayer/blob/master/docs/hub.md) of the Multiplayer mod serves the pages and the list
- Open to every search engine, AI crawler and archive: `robots.txt`, `sitemap.xml`, `llms.txt` and JSON-LD
- No cookie, no tracker, no request to another host. One Python script writes the pages, without packages

## Requirements

- Python 3 to generate pages with `build` and serve `site/` locally.
- Node.js to run `test/site.test.mjs` and Prettier.
- Ruff to lint and format `build`.

## Building

Clone the repository, generate the pages and view `site/` locally:

```sh
git clone https://github.com/MattFor/tactics.mattfor.com.git
cd tactics.mattfor.com
./build                             # generate HTML and sitemap.xml in site/
./build --fetch                     # the same, with the newest changelogs of the mods from GitHub
python3 -m http.server 8000 -d site # view at http://127.0.0.1:8000
```

The link preview `site/share.gif` is a recording of `share/index.html`. `share/cut` makes its scenes from the films.

Run the checks:

```sh
./build --check
node --test test/site.test.mjs
ruff check . && ruff format --check .
npx --yes prettier --check .
```

## License

MIT, see [LICENSE](LICENSE). By [MattFor](https://github.com/MattFor).

The folder `service/` is not under MIT, see [NOTICE](NOTICE).

The GitHub and Ko-fi icon paths in [build](build) come from [Simple Icons](https://simpleicons.org) (CC0 1.0). This project is not affiliated with [Graviteam](https://graviteam.com/).
