# Algorithm Generator + API Booster

Quick-start service that generates algorithm ideas and ships with a zero-dependency API booster (retries, backoff, concurrency, rate limiting, caching, circuit breaker). Includes a simple UI with a button to trigger generation.

## Run

```bash
npm start
# open http://localhost:3000
```

## Dev

```bash
npm run dev
```

## Test

```bash
npm test
```

## Endpoints

- `GET /api/health`: health check
- `POST /api/generate`: body `{ prompt: string, count?: number }`

## Notes
- No external runtime deps required. Uses Node 18+ global `fetch` and a minimal in-memory queue/cache.
- The UI is served from `public/index.html`.

---

# Hacking resources and cheat sheets
<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->
[![All Contributors](https://img.shields.io/badge/all_contributors-0-orange.svg?style=flat-square)](#contributors-)
<!-- ALL-CONTRIBUTORS-BADGE:END -->
List of hacking utilities. Resources that I consider useful and that I have been and continue to collect during my study.

## Index

 * [Tools](tools.md)
 * [OS distributions / Virtual machines](os-distribution-virual-machines.md)
 * [Bibliography / Tutorials / Conferences](bibliography-tutorials-conferences.md)
 * [Other links](other-links.md)
 * Cheat sheets
   * [Cloud hacking cheat sheet](cloud-hacking-cheat-sheets.md)
   * [DoS cheat sheet](dos-cheat-sheet.md)
   * [Hacking web cheat sheet](hacking-web-cheat-sheet.md)
   * [Hacking wireless cheat sheet](hacking-wireless-cheat-sheet.md)
   * [Internet of Things (IoT) hacking cheat sheet](iot-hacking-cheat-sheets.md)
   * [NMap command cheat sheet](nmap-cheat-sheet.md)
   * [Session hijacking cheat sheet](session-hijacking-cheat-sheet.md)
   * [Spoofing networks cheat sheet](spoofing-network-cheat-sheet.md)
   * [Steganography cheat sheet](steganography-cheat-sheet.md)
   * [System hacking cheat sheet](system-hacking-cheat-sheet.md)
 * [Contributors](#contributors)
 * [License](#license)


## Contributors 
<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

This repository follows the [all-contributors](https://github.com/all-contributors/all-contributors) specification. Contributions of any kind welcome!


## License

© 2023 [javierizquierdovera.com](https://javierizquierdovera.com)

Licensed under the [Apache License, Version 2.0](https://www.apache.org/licenses/LICENSE-2.0) ([`LICENSE-APACHE`](LICENSE-APACHE)) or the [MIT license](https://opensource.org/licenses/MIT) ([`LICENSE-MIT`](LICENSE-MIT)), at your option.

`SPDX-License-Identifier: (Apache-2.0 OR MIT)`