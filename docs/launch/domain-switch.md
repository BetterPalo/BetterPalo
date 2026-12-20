---
title: Domain switch checklist
---

For #12. Do the steps in order. The site keeps working on workers.dev until
step 4 is deployed.

1. **Register** `betterpalo.org` in Cloudflare Registrar (`@Zyxavy`).
2. **Attach** it to the Worker: Workers & Pages > betterpalo > Settings >
   Domains & Routes > Add > Custom domain > `betterpalo.org`. Cloudflare
   creates the DNS record and certificate. Add `www.betterpalo.org` too, or
   add a redirect rule from `www` to the bare domain.
3. **Check** that `https://betterpalo.org` serves the site before going on.
4. **Change the site address in one place:** `siteUrl` in `src/config/lgu.ts`
   (delete the TODO above it). The canonical links, og tags, JSON-LD, sitemap
   and the `Sitemap:` line in `robots.txt` all come from it. There is no
   `public/robots.txt` to edit.
5. **Change the repository variable** `PRODUCTION_URL` to
   `https://betterpalo.org` (Settings > Secrets and variables > Actions >
   Variables). The deploy smoke test and the scheduled monitor use it.
6. **Update the words** in:
   - `PRODUCT.md` (the Name line)
   - `docs/maintainers.md` (the smoke test and monitoring addresses, and the
     analytics review)
   - ADR 0010 (the "Revised" note and the Domain line)
7. **Deploy**, then check:
   - `https://betterpalo.org/sitemap-index.xml` lists `betterpalo.org` URLs.
   - A guide's page source shows `rel="canonical"` and `hreflang` on
     `betterpalo.org`.
   - The Facebook sharing debugger shows the image for a guide link.
8. **Keep workers.dev on** (`workers_dev: true` in `wrangler.jsonc`) for a few
   weeks so old shared links still work. The canonical tags already point
   search engines at the new domain.
9. Repeat the [analytics review](../maintainers.md#cloudflare-web-analytics) for the new domain.
