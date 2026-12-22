# 2026-11-28: Google Search Console verification tag

- **Considered:** a Domain property (needs a DNS record at the registrar), an uploaded HTML file, or a meta tag on every page.
- **Chose:** a URL prefix property for https://everythingmorgantown.org/ with the meta tag, added in `site/src/layouts/Base.astro`. It needs no DNS access and lives in the repo, so anyone can see why it is there. David owns the property with his own Google account. Free.
- **Shipped:** the `google-site-verification` tag on every page. Next in the same session: verify, submit the sitemap, and import the site into Bing Webmaster Tools from Search Console (also free, no second tag). (#89)
- **Bing (same day):** importing from Search Console found no sites (Google shared only the email address), so the site was added to Bing Webmaster Tools by hand with its `msvalidate.01` meta tag in the same place.
- **Scoreboard:** should end "our pages in search: 0" in the weekly visibility and findability runs. Check 2026-12-13, two weeks after the sitemap goes in.

Checked 2026-12-13: Google Search Console shows 323 pages indexed and 29 clicks (November 28 to December 5), but our own search tool still found none of our pages for any of the 76 findability questions, even scanning past the top 3. "Our pages in search" stays 0 by the method.
