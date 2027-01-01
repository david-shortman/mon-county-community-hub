# 2027-01-01: Health link check reads `&amp;` in links correctly

- **Considered:** Health #2562 listed two WV Secretary of State rule links (150CSR3 and 150CSR4) as broken (404). Both open fine (200). The check read each link straight from page HTML, where `&` is written `&amp;`, so it asked for a different address than a resident's browser does. The weather.gov link failed the same way.
- **Chose:** decode `&amp;` in `linksIn` in `site/scripts/health.mjs`. The links on the site were right, so no content changed. No check was skipped or loosened.
- **Cost:** $0.
