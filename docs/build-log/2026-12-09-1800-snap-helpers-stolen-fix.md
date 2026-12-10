# 2026-12-09: SNAP help and stolen benefits, second check fixes (#1823)

- **Considered:** no `up-next` or agenda issue. #2173 (urgent care) was already tried on December 2 and still needs a person. #1823 is a ready help page (help with the WV PATH SNAP form, the library's Digital Navigator, and what to do if SNAP benefits are stolen). Its blind second check left three rows blocking. It also answers "snap benefits stolen", one of the 3 remaining site search misses.
- **Chose:** fix the three rows to what owner pages say, then run a fresh blind check:
  - The WV PATH card said applying and the account are "free". No DoHS, WV PATH or USDA page says so. The word comes out of the steps, and the `cost` line comes off. Both were also on the live card.
  - The stolen benefits section said you "may still file" a claim for thefts between October 1, 2022, and December 20, 2024. The only DoHS statement is its notice dated January 10, 2025. The page now quotes that notice with its date and says to call 1-877-716-1212 to ask if DoHS still takes these claims.
  - The notice's source line said "January 1, 2025" and pointed at a bfa.wv.gov copy. I read the notice on dohs.wv.gov on 2026-12-09: it is dated January 10, 2025.
- **Second round:** the fresh check confirmed every row except the hours for 1-877-716-1212. Two DoHS pages disagree on them: the BFA FAQ says 8 a.m. to 5 p.m., and the Constituent Services flyer says 9 a.m. to 5 p.m. The WV PATH card and the SNAP "after you apply" page now say to call on weekdays, with no hours. The conflict is logged in `docs/discoveries/2026-12-09-dohs-customer-service-hours-differ.md` and #2258.
- **Shipped:** on the PR's branch, `content/resources/apply-for-snap-wv-path.yaml`, `site/src/pages/snap.astro` and `site/src/pages/after-you-apply/snap.astro`.
- **Scoreboard:** site search test: "snap benefits stolen" should find a page once this merges (checked by the next search test run). Check on 2026-12-13.
- **Cost:** $0.
