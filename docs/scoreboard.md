# Scoreboard

How we know whether the project is helping. The [charter](CHARTER.md#how-we-measure) sets four levels, from what Claude can move by itself to what only the community can give us. Every run of the daily loop tries to move these numbers.

| Level | Status | Latest |
|---|---|---|
| 1. Findability | **Measured** | **77 / 100** on the original 32 questions, 2026-12-27 (weekly run; baseline 76). All 78 questions: 76 (the 76 asked last week: 75). Answer pages on our site: 76 of 78. Google has indexed 323 of our pages, but none showed up in this run's searches yet. |
| 2. Use | **Measured** (monthly, by hand) | **697 visits in November 2026**, the first full month ([`content/use/visits.yaml`](../content/use/visits.yaml)). Home page 107, topics 31, calendar 26, where to stay tonight 17. Google search sent 29 clicks from November 28 to December 5 ([console readings](visibility/2026-12-07-consoles.md)). |
| 3. Action | Not measured yet | None |
| 4. Recognition | Not measured yet | None |

## Level 1: Findability

### Personas (2026-11-14)

32 of 32 personas pass the path check; 26 of 32 pass every findability question (10 or more of 15, in runs up to 2026-11-08); every top need has a persona and a page. The six below 10: new baby, home from jail, just moved, rural homeowner, reads another language best, looking for their people. Updated monthly by the persona review ([`docs/personas.md`](personas.md#monthly-review-1037), #1037).

### Weekly run: 77 on the original 32, 76 on all 78 questions (2026-12-27)

Seven testers ran all 78 questions with the same search words, rubric and reworded searches. Two questions are new this week: low cost internet at home (q77) and finishing high school or getting reading help as an adult (q78). Results: [`content/findability/2026-12-27.yaml`](../content/findability/2026-12-27.yaml), [build log](build-log/2026-12-28-0033-findability-weekly-2026-12-27.md).

- **No real change: 77 on the original 32 and 75 on the 76 questions asked last week.** All 78 together: 76. Two questions moved, none from our site: a warm place tonight (q26) rose 12 to 13 because the city's PATHWAYS to Help page is now the first result and names the Winter Haven warming shelter; a power outage (q59) fell 12 to 11 because last winter's city notice with the outage line and a warming spot left search.
- **First scores:** q77 low cost internet 11 (only commercial comparison sites show up; no official, library or nonprofit page, and the state Internet for All page still describes a program that ended in 2024). q78 adult diploma 13 (MTEC's Adult Learning Center is the third result). MTEC's equivalency page names the HiSET test while the state says GED ([discovery](discoveries/2026-12-28-mtec-equivalency-test-name.md)).
- **Our pages are still not in search: 0 of 76.** Testers scanned every link of every plain and reworded search.
- **Leading measure: 76 of 78 questions have an answer page on our site** (both new questions have one). Still no page: crime trends (q23, #772) and garden plots (q35). q25 eviction help now points to [/behind-on-rent/](https://everythingmorgantown.org/behind-on-rent/), where the Legal Aid card moved (#2434).
- **Top 3 results with a correct local answer:** 10 of the original 32 (same), 28 of all 78 (27 of the 76).
- **Source benchmark:** our page beats every other source on 8 of 9 urgent needs and meets the bar on 7 of 9 again. Eviction help is back now that our Legal Aid card notes the online application pause (#2372, #2384).
- **Site search test** (our own search box): 98.5% of 333 test queries find the right page in the top 3 (328; two queries were added for the new needs).

The topic, dimension and worst-gap tables below are from this 2026-12-27 run.

### Weekly run: 77 on the original 32, 75 on all 76 questions (2026-12-20)

Seven testers ran all 76 questions with the same search words, rubric and reworded searches. Results: [`content/findability/2026-12-20.yaml`](../content/findability/2026-12-20.yaml), [build log](build-log/2026-12-21-0028-findability-weekly-2026-12-20.md).

- **Original 32 up 1 to 77; all 76 unchanged at 75.** Three questions moved, none from our site: registering to vote (q30) rose 12 to 13 as the city's voter page is back at result 1; a warm place tonight (q26) rose 11 to 12 because the city's PATHWAYS to Help page fit a phone this week (it has moved both ways before); unemployment (q54) fell 14 to 13 as WorkForce WV's basics page dropped from 2nd to 5th behind federal data pages. Treat the original 32 as about where it has been since October.
- **Our pages are still not in search, even past the top 3: 0 of 74.** Testers scanned every link of every plain and reworded search.
- **Leading measure: 74 of 76 questions have an answer page on our site** (no change). Still no page: crime trends (q23, #772) and garden plots (q35).
- **Top 3 results with a correct local answer:** 10 of the original 32 (was 8), 27 of all 76 (was 26).
- **Source benchmark:** our page beats every other source on 7 of 9 urgent needs (was 8) and meets the bar on 6 of 9 (was 7). The drop is eviction help (q25): Legal Aid WV closed online applications from December 18 to January 4, and our page still says you can apply online. Filed as #2372, time-sensitive.
- **Site search test** (our own search box): 98.8% of 331 test queries find the right page in the top 3 (327, same).


### Weekly run: 76 on the original 32, 75 on all 76 questions (2026-12-13)

Seven testers ran all 76 questions with the same search words, rubric and reworded searches. Results: [`content/findability/2026-12-13.yaml`](../content/findability/2026-12-13.yaml), [build log](build-log/2026-12-14-0030-findability-weekly-2026-12-13.md).

- **No real change: 76 on the original 32 (last week's 77 was noise) and 75 on all 76.** Three questions moved, none from our site: deeds (q64) fell 14 to 12 as copies of old deed books pushed the County Clerk page to 15th; registering to vote (q30) fell 13 to 12 as the city's voter page left the plain search; a power outage (q59) rose 10 to 12 as a reworded search reached a city notice from last winter with the outage line and a warming spot.
- **Our pages are still not in search, even past the top 3.** Google Search Console shows 323 of our pages indexed with 29 clicks from November 28 to December 5 ([console readings](visibility/2026-12-07-consoles.md)), at an average position of 16. This week, for the first time, testers scanned every link each search returned, not just the top 3, and found none of our pages for any of the 76 questions. So by the method our pages still do not count. Our search tool is not Google on a resident's phone, and the console shows real people do reach us.
- **Leading measure: 74 of 76 questions have an answer page on our site** (no change). Still no page: crime trends (q23, #772) and garden plots (q35).
- **Top 3 results with a correct local answer:** 8 of the original 32 (was 9), 26 of all 76 (was 28).
- **Source benchmark:** our page beats every other source on 8 of 9 urgent needs and meets the bar on 7 of 9 again, now that the LIEAP line is fixed (#2213).
- **Site search test** (our own search box): 98.8% of 331 test queries find the right page in the top 3 (327, was 326).


### Weekly run: 77 on the original 32, 75 on all 76 questions (2026-12-06)

Seven testers ran all 76 questions with the same search words, rubric and reworded searches as last week. The q01 to q11 tester ran only the plain searches, which matched last week, so the scores for those 11 that rested on a reworded search are carried forward. Results: [`content/findability/2026-12-06.yaml`](../content/findability/2026-12-06.yaml), [build log](build-log/2026-12-07-0033-findability-weekly-2026-12-06.md).

- **The original 32 rose from 76 to 77, the first time above the baseline. Treat it as noise.** It comes from two one-point phone scores: the city's meeting procedures page (q12) and service request page (q14) loaded and fit a phone on every try this week, where last week each failed once in five tries. Neither change is ours, and the same pages have moved both ways before. All 76 questions stay at 75.
- **Other movers, none from our site:** a printable resource list (q62) rose 11 to 13 because the city's PATHWAYS to Help page now fits a phone. A power outage (q59) fell 12 to 10 because FirstEnergy's outage page left search again. A grief support group (q71) fell 13 to 12: the GriefShare Morgantown listing that leads search now says no groups are scheduled, and a WVU Carruth Center community groups page was the best answer after a reworded search.
- **Leading measure: 74 of 76 questions have an answer page on our site** (no change). Still no page: crime trends (q23, #772) and garden plots (q35).
- **Our pages are still not in search: 0 of 74** (#89).
- **Top 3 results with a correct local answer:** 9 of the original 32 (same), 28 of all 76 (was 29).
- **Source benchmark (monthly full run):** our page beats every other source on 7 of 9 urgent needs (was 8) and meets the bar on 6 of 9 (was 7). The drop is heating help: the state opened regular LIEAP on November 30, through December 11, and our page still says no date is posted. Fix filed as #2213.
- **Site search test** (our own search box): 98.5% of 331 test queries find the right page in the top 3, the same as last week.

### Weekly run: 76 on the original 32, 75 on all 76 questions (2026-11-29)

Seven testers ran all 76 questions with the same search words, rubric and reworded searches as last week. Results: [`content/findability/2026-11-29.yaml`](../content/findability/2026-11-29.yaml), [build log](build-log/2026-11-30-0032-findability-weekly-2026-11-29.md).

- **No change overall: 76 on the original 32 and 75 on all 76.** Four questions rose and none fell, all from other sites:
  - Which office records a deed (q64) rose 12 to 14: a County Clerk recording page now ranks second and posts this week's holiday hours.
  - A power outage (q59) rose 10 to 12: FirstEnergy's outage help page now shows up with the outage line, replacing an old news story. It still does not say where to get warm.
  - A business license (q09) and borrowing a tool (q41) each gained a phone point: the city's pages fit the screen this week.
- **Leading measure: 74 of 76 questions have an answer page on our site** (no change). Still no page: crime trends (q23, #772) and garden plots (q35).
- **Our pages are still not in search: 0 of 74** (#89).
- **Top 3 results with a correct local answer:** 9 of the original 32 (same), 29 of all 76 (was 28).
- **Source benchmark:** no change. Our page beats every other source on 8 of 9 urgent needs and meets the bar on 7 of 9. The heating help page needs a wording update now that the pre-LIEAP deadline has passed (#2142).
- **Site search test** (our own search box): 98.5% of 331 test queries find the right page in the top 3 (326, was 327).

### Weekly run: 76 on the original 32, 75 on all 76 questions (2026-11-22)

Seven testers ran all 76 questions with the same search words, rubric and reworded searches as last week. Results: [`content/findability/2026-11-22.yaml`](../content/findability/2026-11-22.yaml), [build log](build-log/2026-11-23-0035-findability-weekly-2026-11-22.md).

- **The original 32 stay at 76. All 76 rose from 74 to 75.** Twelve questions moved, none because of our site:
  - Thrift stores (q38) rose 8 to 14 and selling kids' clothes (q42) rose 10 to 14. A WVU Women's Resource Center clothing page, updated March 2026, now shows up in search: 4th for thrift stores and 1st for kids' clothes. The lead checked both searches.
  - A stray dog (q67) rose 10 to 12: the city's Animal Control directory page now shows up. A community dinner (q45) rose 7 to 9: a WVU community resources list with a free Sunday breakfast replaced a statewide PDF.
  - One point up: a place to stay tonight (q26, the city's resource page now ranks first), a teen work permit (q52, the state FAQ now shows at its new address), unemployment (q54) and identity theft (q63, the Attorney General's page is now first).
  - Down: garden plots (q35) 7 to 5, as the 2026 planning memo left search. A business license (q09), potholes (q14) and borrowing a tool (q41) each lost a phone point: the city's pages scroll sideways or failed to load on some tries.
- **Leading measure: 74 of 76 questions have an answer page on our site** (no change). Still no page: crime trends (q23, #772) and garden plots (q35).
- **Our pages are still not in search: 0 of 74** (#89).
- **Top 3 results with a correct local answer:** 9 of the original 32 (was 8), 28 of all 76 (was 23).
- **A discovery:** the state's reentry planner, now near the top of search for help after prison, still carries another state's ID and housing rules ([discovery](discoveries/2026-11-23-reentry-planner-nebraska-text.md)).
- **Source benchmark:** our page beats every other source on 8 of 9 urgent needs (was 7) and meets the bar on 7 of 9 (was 6), now that the Legal Aid fact is fixed.
- **Site search test** (our own search box): 98.8% of 331 test queries find the right page in the top 3, the same as last week.

### Weekly run: 76 on the original 32, 74 on all 76 questions (2026-11-15)

Seven testers ran all 76 questions with the same search words and rubric, reusing last week's reworded search where the note named it. Results: [`content/findability/2026-11-15.yaml`](../content/findability/2026-11-15.yaml), [build log](build-log/2026-11-16-0035-findability-weekly-2026-11-15.md).

- **The original 32 stay at 76.** The larger sets rose: the 45 from 71 to 74, the 62 and the 65 from 71 to 73. Almost all of that is one question, and none of it comes from our site:
  - Renting a hall for a party (q44) rose 0 to 13. A plain search now puts the county parks booking pages first: the Camp Muffly Dining Hall and pavilions that name birthday parties, seats and a day price. This is a change in what search shows, checked again by the lead.
  - Speaking at City Council (q12) rose 10 to 12: the city's council rules and meeting procedures now rank in the top 3.
  - Smaller moves of one point: selling food at an event (q11, +1, the health department's permit form now ranks first), plant problems (q34, +1), free tax help (q46, +1, the page fits a phone again), a printable resource list (q62, +1, a different reworded search, so less comparable), school test scores (q22, -1, the best news story now has a pop-up on phones) and garden plots (q35, -1, the older story left search).
- **11 new questions scored for the first time** (q66 to q76): 77 together. Highest: birth certificate, grief group and marriage license (13). Lowest: a child lead test (q72) 9, a stray dog (q67) and debt collector rights (q70) 10, where search shows no official or nonprofit page.
- **Leading measure: 74 of 76 questions have an answer page on our site** (every new question has one). Still no page: crime trends (q23, #772) and garden plots (q35).
- **Our pages are still not in search: 0 of 74** (#89).
- **Top 3 results with a correct local answer:** 8 of the original 32 (was 6), 23 of all 76.
- **One fact on our pages is out of date this week:** Legal Aid of West Virginia's online applications are closed November 10 to 19, while our eviction help says you can apply online. The fix is in PR #1824, waiting for David, and #1861 takes the note out after Legal Aid reopens.
- **Site search test** (our own search box): 98.8% of 331 test queries find the right page in the top 3, and all 63 full questions do.

### Weekly run: 76 on the original 32, 71 on all 65 questions (2026-11-08)

Six testers ran all 65 questions with the same search words and rubric. Results: [`content/findability/2026-11-08.yaml`](../content/findability/2026-11-08.yaml), [build log](build-log/2026-11-09-0035-findability-weekly-2026-11-08.md).

- **No change overall.** The original 32 stay at 76, and the 45, the 62 and all 65 questions score 71. Eight questions moved, none because of our site:
  - The next election and ballot (q32) fell 11 to 8. The November 3 election is over, and the county clerk's pages show no date or ballot for the next one. Keeping the next election current is #1383.
  - A community dinner this weekend (q45) rose 0 to 7. A reworded search reached a statewide food list from November 2025 that names a weekly Saturday meal downtown. Nothing confirms it this weekend, so it counts as partial. This move comes from how the tester searched, not a change on any site.
  - A diabetes prevention class (q47) fell 12 to 10: the November 2025 class notice dropped out of search, leaving older notices.
  - Smaller moves of one point: a business license (q09, +1, the city's steps page is first again), a pothole (q14, +1, the city's page fits a phone again), free tax help (q46, -1, the magazine page now scrolls sideways), Medicare help (q48, -1, ranking) and a teen work permit (q52, -1, the state moved its FAQ and the old address is a 404).
- **3 new questions scored for the first time:** identity theft (q63) 12, which office records deeds and keeps court records (q64) 12, and the last frost date (q65) 14.
- **Leading measure: 63 of 65 questions now have an answer page on our site** (60 of the 62 from last week, up from 59, because the new [/unemployment/](https://everythingmorgantown.org/unemployment/) page answers q54). Still no page: crime trends (q23, #772) and community garden plots (q35).
- **Our pages are still not in search: 0 of 63.** Search engine setup waits on David (#89).
- **Top 3 results with a correct local answer:** 6 of the original 32 (was 5), 14 of all 65.
- **Pages that fail:** the same city, utility and school district pages are still gone while they lead search results ([discovery](discoveries/2026-11-09-dead-official-pages-in-search.md)).
- **Site search test** (our own search box): 97.6% of 289 test queries find the right page in the top 3, and all 41 full questions do ([run](../content/findability/search-runs/2026-11-08-2349.json)).

### Weekly run: 76 on the original 32, 71 on all 62 questions (2026-11-01)

The first Sunday run, two days after the backlog sprint. Six testers ran all 62 questions with the same search words and rubric. Results: [`content/findability/2026-11-01.yaml`](../content/findability/2026-11-01.yaml), [build log](build-log/2026-11-02-0030-findability-weekly-2026-11-01.md).

- **No change on the questions we had before.** The original 32 stay at 76 and the 45 from last week stay at 71. Only one question moved: reporting a pothole (q14) went from 13 to 12 because the city's service request page now scrolls sideways on a phone. That is a change on another site, not ours.
- **17 new questions scored for the first time** (q46 to q62, one per resident persona, #1036). Together they score 71. Free tax help (q46) and food for WVU students (q53) score 15 of 15. A septic permit (q58) and a medical interpreter (q60) score 0: both searches showed only other counties' pages or job ads. WIC sign-up (q50) and help after prison (q55) score 9.
- **Leading measure: 59 of 62 questions now have an answer page on our site** (43 of the 45 from last week, up from 38; 31 of the original 32, up from 27). The five pages that were waiting in open PRs last week are live: mental health help today, a business license, potholes, housing vouchers and borrowing a tool. Still no page: crime trends (q23), community garden plots (q35) and filing for unemployment (q54; the page is planned in #790 and #1161).
- **Our pages are still not in search: 0 of 59.** So by the method they do not raise the score yet. Search engine setup waits on David (#89). This is still the main thing holding the score back.
- **Top 3 results with a correct local answer:** 5 of the original 32 (same as last week), 13 of all 62.
- **Pages that fail:** the city's waste, recycling guide and open board seats pages and the utility's hazardous waste page still return 404 while ranking in the top 3. The school district's results article (q22) still returns 404. The city's old public comment sign-up form (q12) now returns 404.

### Answer-page recheck: 38 of 45 questions answered on our site (2026-10-31b)

Sprint wave 3 (#529) built answer pages for questions the site could not answer yet, then rechecked them. Results: [`content/findability/2026-10-31b.yaml`](../content/findability/2026-10-31b.yaml), [build log](build-log/2026-10-31-1800-findability-answer-recheck.md).

- **On our site: 38 of 45 questions now have an answer page, up from 33.** On the original 32 it is 27, up from 24. New: volunteering this weekend (q16, [/volunteer/](https://everythingmorgantown.org/volunteer/)), school test scores (q22, [/how-we-are-doing/#schools](https://everythingmorgantown.org/how-we-are-doing/#schools)), soil tests (q33, [/soil-test/](https://everythingmorgantown.org/soil-test/)) and plant problems (q34, [/plant-problems/](https://everythingmorgantown.org/plant-problems/)). The next election and ballot (q32) was answered on [/vote/](https://everythingmorgantown.org/vote/) by #970 after the end-of-sprint run.
- **In search: still 0 of 38.** We ran the plain search again for the five newly answered questions. None of our pages showed up, so the scores do not change: 76 on the original 32 and 71 on all 45. Search indexing waits on David's decision in #89.
- **Answered in an open PR, waiting for David:** mental health help today (q06, #687), a business license (q09, #817), potholes (q14, #550), housing vouchers (q27, #832) and borrowing a tool (q41, #741).
- **Still no answer:** crime trends (q23; crime numbers are open on #772) and community garden plots (q35; no official page found, leads on #438).

### Latest run: 76 out of 100 on the original 32 questions (2026-10-31, end of sprint)

A recheck after the October 30 to 31 backlog sprint (#529), when the site had grown from about 30 pages to about 118. Results: [`content/findability/2026-10-31.yaml`](../content/findability/2026-10-31.yaml), [build log](build-log/2026-10-31-0300-findability-end-of-sprint.md).

- **The score did not move: 76, the same as the baseline.** 27 of the original 32 questions scored the same. Five moved by a point or two, and none because of our site: q01 heating help (+1) and q03 water shutoff help (+2) because testers found a "last updated" date and a better reworded search, q13 council member (+1) because the city's ward pages now agree, q09 business license (-1) and q12 speaking at council (-1) from search ranking and a city page that now scrolls sideways on a phone. Treat moves this size as noise.
- **Leading measure: 24 of 32 questions now have an answer page on our site, up from 6.** With the 13 questions added during the sprint, it is 33 of 45.
- **Our pages are still not in search: 0 of 33.** The method only counts our page once it shows up in a resident's search (or an official page links to it), so the sprint's pages cannot raise the score until search engines index the new domain. The site has no search engine accounts yet; that is David's decision (#89). This is the main thing holding the score back.
- **Top 3 results with a correct local answer:** 5 of 32 (was 6; q09 slipped to fourth).
- **The 13 newer questions** (growing, secondhand, community centers) score 57 out of 100 together. Renting a hall (q44) and a community dinner this weekend (q45) still score 0: search shows nothing usable, while our community centers pages answer both. Garden plots (q35), free seeds (q36), thrift stores (q38) and flea markets (q39) score 8. Two of those scores (q38, q39) came from search snippets because the best pages refused every tool; the notes say so.

**Score by topic, all 45 questions** (0 to 100, lowest first): community centers 27, recycling 60, growing 65, secondhand 67, transportation 70, local government 73, community health data 73, small business 76, philanthropy and volunteering 76, housing 80, civic participation 82, help with bills and food 83, medical care 83. Dimensions on the original 32 (average out of 3): found 2.0, steps 2.5, current 2.3, plain 2.0, works on a phone 2.7.

**Questions with no page of ours yet:** mental health help today (q06), a business license (q09), potholes (q14), volunteering this weekend (q16), school test scores (q22), crime trends (q23), housing vouchers (q27), the next election and ballot (q32), soil tests (q33), plant problems (q34), garden plots (q35), and borrowing a tool (q41; the MOTO tool library is in our data but not on the sell or donate page).

### Same-day recheck: 76 out of 100 (2026-10-28)

A second run a few hours after the baseline, after the first three hub guides went live (recycling, help paying utility bills, where to stay tonight). Results: [`content/findability/2026-10-28b.yaml`](../content/findability/2026-10-28b.yaml).

- **No change overall.** 30 of 32 questions scored the same. Two moved, in opposite directions, and both came from other sites or search ranking, not from our work: starting a business (q09) rose 11 to 13 because the city's steps page now ranks first and fits a phone screen, and county commission agendas (q15) fell 11 to 9 because search no longer reached the county's agenda page. The q15 drop looks like search variation; the official page still loads and is current.
- **Our pages are not in search yet.** 6 of 32 questions now have a direct answer page on the site (q01, q03, q19, q20, q21, q26). None of them showed up in any search, and no official page links to them, so by the method they do not count yet. New pages usually take days to weeks to be indexed, and the site has no search engine accounts yet (#89). The next weekly run (2026-11-01) will check again.
- **Leading signal:** 6 of 32 questions had a correct local answer in the top 3 search results (5 at baseline, the change is q09).

The baseline write-up follows the tables below.

### Baseline: 76 out of 100 (2026-10-28, first run)

We asked 32 questions a Mon County resident might have, across 10 topic areas. For each one we searched the web in plain words, followed links like a person on a phone, and scored the best answer we could reach.

- Questions: [`content/findability/questions.yaml`](../content/findability/questions.yaml)
- Results, with the best URL and a note for every question: [`content/findability/2026-10-28.yaml`](../content/findability/2026-10-28.yaml)

**What the number means.** 76 does not mean things are mostly fine. It scores the *best* answer a determined person could reach, often after rewording a search or digging through a site. The weakest part is the first step: only 5 of 32 questions had a correct local answer in the top 3 search results. In 6 questions, a plain search did not lead to a usable local answer at all.

**Score by topic, original 32 questions** (latest run, 2026-12-27, 0 to 100, lowest first; at baseline local government was 77, small business 73, help with bills and food 78 and civic participation 82):

| Topic | Score | Questions |
|---|---|---|
| Recycling and disposal | 60 | 3 |
| Transportation | 70 | 2 |
| Community health data | 71 | 3 |
| Civic participation | 76 | 3 |
| Philanthropy and volunteering | 76 | 3 |
| Local government | 78 | 4 |
| Small business | 80 | 3 |
| Help with bills and food | 83 | 4 |
| Medical care | 83 | 4 |
| Housing | 87 | 3 |

All 78 questions by topic (2026-12-27, lowest first): language 0 (1 question), recycling 60, veterans 67, growing 68, housing 69, community health data 71, family 71, transportation 73, civic participation 76, community centers 76, philanthropy and volunteering 76, safety 76, work 78, aging 80, local government 80, medical care 80, pets 80, secondhand 80, small business 80, moving here 83, helping others 87, help with bills and food 89. Topics with one or two questions move a lot from a single score.

**Score by dimension** (latest run, original 32, average out of 3): found 2.2, steps 2.6, current 2.2, plain language 2.0, works on a phone 2.7. At baseline found was 2.0, plain language 2.1 and works on a phone 2.7. All 78: found 2.1, steps 2.5, current 2.1, plain 2.0, phone 2.7.

**Patterns we saw:**

- **Search sends people the wrong way.** Top results were often paid directories, out-of-state places with similar names (Mono County CA, Morganton NC, Mountain Line in Montana), old news stories, or AI meeting summaries, ahead of the local office or nonprofit that actually helps.
- **Dead links on official sites.** 7 questions hit a page that no longer exists (404 or 410), including the city's recycling guide and waste page, the city's open board seats page, and a utility hazardous waste page.
- **Answers locked in PDFs.** 11 questions had their key detail (forms, fees, bus times, sample ballots, glass rules) only in a PDF.
- **No dates.** Many good pages carry no "last updated" date, so a resident cannot tell if they are current.
- **Phones mostly work.** Most pages fit a phone screen. The misses were PDFs and a few fixed-width or wide pages.

### The 5 worst gaps (latest run, all 78 questions)

| Question | Score | What is missing |
|---|---|---|
| How do I get a permit for a new septic system? (q58) | 0 / 15 | Neither search reaches the county health department. Our [septic and wells page](https://everythingmorgantown.org/septic-and-wells/) is not in search. |
| Where can I get an interpreter for a doctor visit? (q60) | 0 / 15 | Only interpreter job ads and out-of-state hospitals. Whether local interpreters are free is open in #1194, #1323 and #1325. |
| Where can I get a community garden plot? (q35) | 5 / 15 | No change: only an undated, older planning PDF about grants to groups shows up, with no way for a resident to get a plot. No page of ours yet. |
| When is trash and recycling pickup on my street? (q19) | 8 / 15 | The city's gone waste page now ranks first, and the hauler's page shows only a cookie banner on a phone. |
| Can I put glass in my recycling bin? (q21) | 8 / 15 | The only clear rule is in a 2019 PDF. See #25. |

Also at 8: the next election (q32, see #1383), free seeds (q36) and flea markets (q39). At 9: county commission agendas (q15; the county posts current agendas, but search finds a year-old one), crime trends (q23), bus to the hospital (q28), seed saving (q37), a community dinner this weekend (q45), sign up for WIC (q50), help after prison (q55) and a child lead test (q72).

Our site has an answer page for 76 of 78 questions, including every one above except q23 and q35, but none of our pages show up in search yet, so these scores do not change.

### The 5 best-served areas

| Question | Score | Why it works |
|---|---|---|
| I'm being evicted. Where can I get free legal help? (q25) | 13 / 15 | Legal Aid of West Virginia has a plain page with forms, videos and a helpline. |
| How do I register to vote, and where is my polling place? (q30) | 13 / 15 | The city's voter page is the top result and links to state registration and polling places. |
| How do I report a pothole or broken streetlight? (q14) | 13 / 15 | The city's service request page clearly points to Morgantown 311. |
| I have no insurance. Where can I see a doctor? (q05) | 13 / 15 | Every top result points to Milan Puskar Health Right, whose site says who qualifies and how to come in. |
| I need a dentist but have no dental insurance. (q08) | 13 / 15 | The Health Department's dental clinic page says plainly it takes Medicaid and what it costs without insurance. |

Eleven questions tied at 13. These five were picked to show a spread of topics. Medical care is the best-served topic overall.

### Ideas filed from this baseline

Each worst gap became a scored idea issue (people helped, amplifies existing work, effort, risk; max 12). Duet ranks the queue.

| Issue | Idea | Score | For |
|---|---|---|---|
| #58 | Trash, recycling and drop-off guide | 11 | code |
| #64 | One page for help paying utility bills | 11 | code |
| #60 | Food pantry finder with days and hours | 10 | duet |
| #63 | Where to donate what | 10 | duet |
| #59 | Where to stay tonight | 9 | duet |
| #61 | Phone-friendly bus times to key places | 9 | code |
| #62 | "How are we doing" pages for crime, health, schools | 8 | code |

### Method (rubric v1)

**Testing a question.**

1. Search the web using the exact `search` words in `questions.yaml`. Note the domains of the top 3 results.
2. Follow results the way a person on a phone would. If the first search fails, try one reworded search. Find the best correct, local, actionable answer.
3. Load the best answer at 390px wide (an iPhone-sized screen) with `node content/findability/mobile-check.js <url>`. It reports whether the page is set up for phones, whether it scrolls sideways, and the latest year mentioned. Some sites block automated browsers. Then check by hand and say so in the note.
4. Score it, and record the best URL, the date checked, and a one-line note.

**Scoring.** Five dimensions, 0 to 3 each, 15 points per question.

| Points | Found | Steps | Current | Plain language | Works on a phone |
|---|---|---|---|---|---|
| 3 | Correct local answer in the top 3 results of the first search | Answer is on the page the result opens (0 to 1 taps) | Dated this year, shows this season's info, or clearly maintained | Short plain sentences and a clear next step | Fits the screen, readable, answer is a web page |
| 2 | Found, but lower in results or after one reworded search | 2 to 3 taps | Dated last year, or undated with no sign of staleness | Mostly plain, some jargon, next step findable | Small problems: some sideways scroll, crowded menus, popups |
| 1 | Only partial, generic (state or national), or conflicting | 4 or more taps, or you must call to learn the answer | Two or more years old, or some broken links or old details | Dense, bureaucratic, or buried in a PDF | Desktop-only layout, or the answer is a PDF or image |
| 0 | Not found, or wrong (then every other dimension is 0) | Could not reach it | Clearly out of date or dead | Hard to understand, no next step | Does not load or cannot be used |

A topic score and the overall score are the points earned divided by the points possible, on a 0 to 100 scale. Each question counts equally.

**Limits of this baseline.** Search results change by day and by person, and our search tool is not the same as Google on a resident's phone. One run was done by four Claude testers working in parallel with the same rubric, so some scoring judgment varies. Treat a change of a few points as noise. A change in a topic score, or a question moving from "not found" to "found", is a real signal.

### How to rerun

1. Copy the latest results file to `content/findability/<today>.yaml` and update `date`.
2. For each question, repeat the four testing steps above with the same `search` words, and overwrite the scores, URL, note and `checked` date.
3. Run `python3 content/findability/score.py content/findability/<today>.yaml` to get the overall, topic and dimension scores and the leading measure.
4. Add a row to the history table below and a short line in the build log on what moved and why. Include the leading measure from step 3.
5. If a build log file promised a check for this date, add a "Checked YYYY-MM-DD:" line to that file with what you found.

Rules for keeping runs comparable: keep question ids and `search` words fixed. Add new questions with new ids rather than rewording old ones. Retire a question by adding `retired: <date>`, not by deleting it. If the rubric changes, bump `rubric_version` and note it in the history table, because scores across versions are not directly comparable.

**Our own pages and the leading measure (#110).** Every result also records two fields. They keep the name `hub_page` from before the site was renamed, so old and new runs line up.

- `hub_page`: the page on our site that directly answers the question (its URL, on https://everythingmorgantown.org), or `null` if there is none. "Directly answers" means a resident who lands on it gets the answer or the next step for that exact question, not just a link list. To fill it, check the site's pages (`site/src/pages/`) and the menu, and carry forward last run's value if the page still answers it.
- `hub_in_results`: `true` if one of our pages showed up in the plain or the reworded search, else `false`. Our page counts toward the score only when this is `true`, or when an official page links to it.

`score.py` prints the **leading measure**: how many of the questions have an answer page on our site, and how many of those pages showed up in search. It warns when a `hub_page` has no matching page in `site/src/pages/` (a renamed or removed page). Report both numbers in the history table and the build log line.

### History

| Date | Overall | Questions | Rubric | Notes |
|---|---|---|---|---|
| 2026-10-28 | 76 | 32 | v1 | Baseline, before the hub published any guides |
| 2026-10-28 | 76 | 32 | v1 | Same-day recheck after the first guides shipped (recycling, utility bills, stay tonight). No change overall. Movers, both from other sites or search: q09 business license +2 (city page now ranks first and fits a phone), q15 county agendas -2 (search missed the agenda page). Hub answer pages: 6 of 32 questions; in search results: 0 (not indexed yet). Top-3 correct answers: 6 of 32 (was 5). [Results](../content/findability/2026-10-28b.yaml), [build log](build-log/2026-10-28-0647-findability-same-day-recheck.md) |
| 2026-10-30 | 27 (3 new questions only) | 3 | v1 | Starting score for the community centers questions q43 to q45 (#460), taken the day the section went live and before search engines indexed it. Not comparable to the full-set overall. Found a center: partial (one center on WVU's volunteer site). Rent a hall and a dinner this weekend: not found. Our answer pages: 3 of 3; in search results: 0. [Results](../content/findability/2026-10-30-centers.yaml) |
| 2026-10-31 | 76 (32 questions); 71 (all 45) | 45 | v1 | End-of-sprint recheck after the site grew to about 118 pages. No change on the original 32: five questions moved a point or two, all from other sites, search ranking or tester judgment. Our answer pages: 24 of 32 (was 6), 33 of 45; in search results: 0 (not indexed yet, #89). Top-3 correct answers: 5 of 32. First scores for q33 to q42. [Results](../content/findability/2026-10-31.yaml), [build log](build-log/2026-10-31-0300-findability-end-of-sprint.md) |
| 2026-11-01 | 76 (32 questions); 71 (all 45); 71 (all 62) | 62 | v1 | Weekly run, first Sunday. No change on the original 32 or the 45 from last week. One mover, from another site: q14 pothole -1 (city service request page now scrolls sideways on a phone). First scores for q46 to q62 (71 together); q58 septic permit and q60 interpreter score 0. Our answer pages: 59 of 62 (43 of 45, was 38; 31 of 32, was 27), all five pending PRs now merged; in search results: 0 (not indexed yet, #89). Top-3 correct answers: 5 of 32, 13 of 62. [Results](../content/findability/2026-11-01.yaml), [build log](build-log/2026-11-02-0030-findability-weekly-2026-11-01.md) |
| 2026-11-08 | 76 (32 questions); 71 (all 45); 71 (all 62); 71 (all 65) | 65 | v1 | Weekly run. No change on any comparable set. Movers, none from our site: q32 next election -3 (the election passed and no next date is posted), q45 community dinner +7 (a reworded search reached a year-old state food list; tester method, not a site change), q47 diabetes class -2 (newer notice left search), q09 +1, q14 +1, q46 -1, q48 -1, q52 -1. First scores: q63 12, q64 12, q65 14. Our answer pages: 63 of 65 (60 of 62, was 59: new /unemployment/ page); in search results: 0 (#89). Top-3 correct answers: 6 of 32 (was 5), 14 of 65. [Results](../content/findability/2026-11-08.yaml), [build log](build-log/2026-11-09-0035-findability-weekly-2026-11-08.md) |
| 2026-11-15 | 76 (32 questions); 74 (all 45); 73 (all 62); 73 (all 65); 74 (all 76) | 76 | v1 | Weekly run. Original 32 unchanged; the larger sets rose 2 to 3, almost all from q44 rent a hall 0 to 13 (county parks booking pages now lead search). Other movers, none from our site: q12 speak at council +2 (city rules now rank), q11 +1, q34 +1, q46 +1, q62 +1 (different reworded search), q22 -1, q35 -1. First scores q66 to q76: 77 together. Our answer pages: 74 of 76; in search results: 0 (#89). Top-3 correct answers: 8 of 32 (was 6), 23 of 76. [Results](../content/findability/2026-11-15.yaml), [build log](build-log/2026-11-16-0035-findability-weekly-2026-11-15.md) |
| 2026-11-22 | 76 (32 questions); 75 (all 45); 74 (all 62); 74 (all 65); 75 (all 76) | 76 | v1 | Weekly run. Original 32 unchanged; all 76 up 1. Movers, none from our site: q38 thrift stores +6 and q42 kids' clothes +4 (a WVU Women's Resource Center clothing page now ranks), q67 stray dog +2, q45 community dinner +2, q26, q52, q54, q63 +1; q35 garden plots -2, q09, q14, q41 -1 (city pages scroll sideways or fail to load on phones). Our answer pages: 74 of 76; in search results: 0 (#89). Top-3 correct answers: 9 of 32 (was 8), 28 of 76 (was 23). [Results](../content/findability/2026-11-22.yaml), [build log](build-log/2026-11-23-0035-findability-weekly-2026-11-22.md) |
| 2026-11-29 | 76 (32 questions); 75 (all 45); 74 (all 62); 75 (all 65); 75 (all 76) | 76 | v1 | Weekly run. No change on the original 32 or all 76. Movers, all up and none from our site: q64 deeds +2 (County Clerk page now ranks), q59 power outage +2 (FirstEnergy outage page now shows up), q09 +1 and q41 +1 (city pages fit a phone this week). Our answer pages: 74 of 76; in search results: 0 (#89). Top-3 correct answers: 9 of 32, 29 of 76 (was 28). [Results](../content/findability/2026-11-29.yaml), [build log](build-log/2026-11-30-0032-findability-weekly-2026-11-29.md) |
| 2026-12-06 | 77 (32 questions); 75 (all 45); 74 (all 62); 75 (all 65); 75 (all 76) | 76 | v1 | Weekly run. Original 32 up 1 to 77, first time above the baseline, but only from q12 and q14 phone points (city pages loaded reliably this week); treat as noise. All 76 unchanged. Other movers, none from our site: q62 printable list +2 (city page now fits a phone), q59 power outage -2 (FirstEnergy page left search), q71 grief group -1 (GriefShare listing now empty). Our answer pages: 74 of 76; in search results: 0 (#89). Top-3 correct answers: 9 of 32, 28 of 76 (was 29). [Results](../content/findability/2026-12-06.yaml), [build log](build-log/2026-12-07-0033-findability-weekly-2026-12-06.md) |
| 2026-12-13 | 76 (32 questions); 75 (all 45); 74 (all 62); 75 (all 65); 75 (all 76) | 76 | v1 | Weekly run. Original 32 back to 76 (last week's 77 was noise); all 76 unchanged. Movers, none from our site: q64 deeds -2, q30 register to vote -1, q59 power outage +2. Testers scanned every result link, not just the top 3: none of our pages appeared, though Google has indexed 323 of them. Our answer pages: 74 of 76; in search results: 0. Top-3 correct answers: 8 of 32, 26 of 76. [Results](../content/findability/2026-12-13.yaml), [build log](build-log/2026-12-14-0030-findability-weekly-2026-12-13.md) |
| 2026-12-20 | 77 (32 questions); 75 (all 45); 74 (all 62); 75 (all 65); 75 (all 76) | 76 | v1 | Weekly run. Original 32 up 1 to 77; all 76 unchanged. Movers, none from our site: q30 register to vote +1 (city voter page back at result 1), q26 warm place tonight +1 (city PATHWAYS page fit a phone), q54 unemployment -1 (WorkForce WV page fell to 5th). Our answer pages: 74 of 76; in search results: 0 of 74 (every link scanned). Top-3 correct answers: 10 of 32, 27 of 76. [Results](../content/findability/2026-12-20.yaml), [build log](build-log/2026-12-21-0028-findability-weekly-2026-12-20.md) |
| 2026-12-27 | 77 (32 questions); 76 (all 45); 75 (all 62); 75 (all 65); 75 (all 76); 76 (all 78) | 78 | v1 | Weekly run. No change on the original 32 or the 76 from last week. Movers, none from our site: q26 warm place tonight +1 (city PATHWAYS page now first and names the warming shelter), q59 power outage -1 (last winter's city notice left search). First scores: q77 low cost internet 11, q78 adult diploma 13. Our answer pages: 76 of 78; in search results: 0 of 76. Top-3 correct answers: 10 of 32, 28 of 78. Set scores now use score.py's rounding: the 2026-12-20 row's 45 and 62 figures should read 76 and 75 (75.6 and 74.5). [Results](../content/findability/2026-12-27.yaml), [build log](build-log/2026-12-28-0033-findability-weekly-2026-12-27.md) |

### Source benchmark

The findability check asks whether a resident can find an answer by searching. The source benchmark asks a second question: **once a resident has a source open, how fast and how completely does it answer them?** It compares our page with the sources residents are handed today, for a few urgent needs (#183, #184). It compares formats, not organizations. These sources are where much of our information comes from.

- Tasks: [`content/findability/benchmark/tasks.yaml`](../content/findability/benchmark/tasks.yaml) (needs, sources, and the text that marks each answer)
- Runs: `content/findability/benchmark/YYYY-MM-DD.yaml`
- Tools: `measure.js` (automatic measures) and `score.py` (tables and the summary), in the same folder

**Sources compared for each need.**

| Name | What it is |
|---|---|
| `ours` | Our page that answers the need (the same page as `hub_page` in the latest findability run) |
| `frn-guide` | The United Way Family Resource Network's 2025 Monongalia County Resource Guide, an 11 page PDF (cover: "Updated February 2025") |
| `city-pathways` | The City of Morgantown's Community Resources page, then its "PATHWAYS to Help" link (1 tap) |
| `official` | The best official answer from the latest findability run (`best_url`) |

**Needs (findability ids):** q01 heating bill help, q02 food pantry this week, q03 water shutoff help, q04 apply for SNAP, q05 a doctor without insurance, q08 a dentist without dental insurance, q25 free legal help for an eviction, q26 a place to stay tonight, q29 a ride to a medical appointment (added 2026-11-14, #1050).

**Measures.** `measure.js` takes the automatic ones. A person or agent scores the rest by reading the source.

| Measure | How it is scored | Who |
|---|---|---|
| Covered | Does the source address this need at all? `yes`, `partial`, or `no`. "Not covered" is an honest result. | Judgment |
| Taps | Taps from opening the source to the answer. For a PDF, the page number the answer is on. | Judgment, PDF page by script |
| Words before the answer | Words a reader passes before the answer text starts. A stand-in for clutter. | Script |
| Weight | Kilobytes downloaded at 390px on a slow 4G profile (150 ms, 1.6 Mbps). Budget for urgent pages: 100 KB (#180). | Script |
| Works on a phone | Sideways scroll, or a PDF that does not fit the screen | Script |
| Reading grade | Flesch-Kincaid grade of about 120 words from the answer on. Target: about 8. | Script |
| Answer card | 1 point each, 8 in all: days and hours; can you tell if it is open today; who qualifies; what to bring; address or how to apply; a next step that is not only a call; a checked or updated date; a link to the provider's own page. | Judgment |
| Must call to learn | Is a phone call the only way to learn the key fact (hours for a place, how to apply for a program)? | Judgment |
| Correct today | Two facts per need checked against the provider's own page, with the URL and date. Never guess. Never check a fact against a second-hand list (our page, the guide, the city's list, news or a directory); `score.py` prints a note when a fact's URL is one of those (#1050). | Judgment |

**Whole journey (added 2026-11-14, #1050).** The measures above start with the source already open. The whole journey counts the trip to get there too, from two starting points: **from search** (a plain web search with the need's `search` text in `content/findability/questions.yaml`, opening the top result first and following links from there) and **from home** (our home page). For each, record under `journeys:` in the run file:

| Measure | How it is counted |
|---|---|
| Taps | Every tap or click from the start to the key fact, counting the search result |
| Sites | Different websites opened on the way |
| Calls | Phone calls needed to learn the key fact (hours for a place, how to apply for a program): 0 or 1 |
| Words | Words read before the answer on the last page (`words_before_answer`) |
| Minutes | Rough, from a fixed formula so runs compare: 15 seconds a tap, 200 words a minute, 5 minutes a call. `score.py` works it out and flags a mismatch |

A start that refuses our tools (robots.txt or a block) is written `scored: false` with the reason, never guessed. The first baseline is [`journeys/2026-11-14.yaml`](../content/findability/benchmark/journeys/2026-11-14.yaml): from home, every need is 1 to 3 taps on one site; from search was not scored, since the top result for q29 refused our robots.txt check. The bar below is unchanged.

**The "dramatically better" bar, written before the first run (2026-10-30).** For an urgent need, our page meets the bar when: the answer is on the page or one tap in, the page is under 100 KB, the answer card scores 7 of 8 or better, no phone call is needed to learn the key fact, and every checked fact is confirmed. Our page **beats** a source when the source does not cover the need, or when ours has more answer card points, has no fact found wrong where the source has none, and does not need a call that a source fully covering the need does not. A source we could not read this run is marked "not scored" and left out, never guessed. If a source beats us on anything, that becomes an `idea` issue. Do not loosen the bar after a run; if it must change, add a dated line here with the reason.

**How the weekly run does it.** The Sunday findability check runs the source benchmark after the findability questions (David's choice, #185). The Monday retro reports one line from it: how many needs our page answers better than every source, and which needs still need a phone call to learn the key fact.

1. Copy the newest run file to `content/findability/benchmark/<today>.yaml` and set `date`.
2. **Our pages, every week:** in `site/`, run `node ../content/findability/benchmark/measure.js --hub-only`. Copy each line's numbers into that source's `auto:`. Re-read each of our pages and update its answer card, `must_call`, and `facts` (check two facts against the provider's page). If our page for a need changed, update `tasks.yaml` and the findability `hub_page` together.
3. **Outside sources, first Sunday of the month only,** or sooner if the PDF's `sha256`, `last_modified` or `kb` changed: run `measure.js` with no options, and re-score the guide, city and official sources the same way. Otherwise carry their scores forward and leave their `checked` dates as they were.
4. Sites that block automated browsers (the city site, WV PATH) are scored by reading the page with a fetch tool. Write `blocked: true` and say "checked by hand" in the note. Never guess a number.
5. Run `python3 content/findability/benchmark/score.py content/findability/benchmark/<today>.yaml`. Put its summary line in the results table below and in the build log entry.
6. Open an `idea` issue for any need where a source beats our page, unless one is already open.
7. Never commit the PDF itself. Store only its URL, size, date and hash. Compare formats, not organizations: "a PDF list makes you call to learn the hours", never "the guide is bad".

**Results**

| Date | Beats every source | Meets the bar | Must call to learn (ours) | Notes |
|---|---|---|---|---|
| 2026-10-30 | 7 of 8 | 1 of 8 (q26 stay tonight) | q03 water shutoff (the utility does not publish payment plans) | First run. [Run file](../content/findability/benchmark/2026-10-30.yaml), [build log](build-log/2026-10-31-0100-source-benchmark.md). Three WVU pages refused our tools after the automatic check, so they were not scored. |
| 2026-11-01 | 7 of 8 | 6 of 8 (q01, q04, q05, q08, q25, q26) | q03 water shutoff (the utility's site still says nothing about payment plans) | First monthly full run. Our page for q05 is now [/no-insurance/](https://everythingmorgantown.org/no-insurance/) (8 of 8). All 16 checked facts on our pages are confirmed. q02 food this week ties the WVU Graduate Education list (7 to 7) and is still 2 taps in; that list has days for several pantries but is dated August 2024 and has an outdated Scott's Run number ([discovery](discoveries/2026-11-02-pantry-lists-disagree.md), #60, #932). The 2025 Resource Guide PDF is unchanged. [Run file](../content/findability/benchmark/2026-11-01.yaml) |
| 2026-11-08 | 7 of 8 | 6 of 8 (q01, q04, q05, q08, q25, q26) | q03 water shutoff | Weekly run, our pages only; outside sources carried forward (the PDF is unchanged). No change. All 16 checked facts on our pages are confirmed. Our pages got heavier (46 to 73 KB, were 36 to 49 KB), still under the 100 KB budget. Still missing on the answer card: what to bring on q02, q04 and q26, and a next step that is not a call on q08. The q25 and q05 answer markers now match the pages' current wording. [Run file](../content/findability/benchmark/2026-11-08.yaml) |
| 2026-11-15 | 7 of 9 | 6 of 9 (q01, q04, q05, q08, q26, q29) | q03 water shutoff | Weekly run, our pages only; outside sources carried forward (the PDF is unchanged). New need q29 (a ride to a medical appointment) meets the bar and beats every source. q25 eviction help no longer meets the bar: Legal Aid's online applications are closed November 10 to 19 and our page still says you can apply online (fix in PR #1824, waiting for David). 17 of 18 checked facts on our pages are confirmed. First weekly journeys: from home, every need is 1 to 3 taps on one site; from search, only q03 could be scored (others refused our robots.txt check or led nowhere). [Run file](../content/findability/benchmark/2026-11-15.yaml) |
| 2026-11-22 | 8 of 9 | 7 of 9 (q01, q04, q05, q08, q25, q26, q29) | q03 water shutoff | Weekly run, our pages only; outside sources carried forward (the PDF is unchanged). q25 eviction help meets the bar again: our page now notes Legal Aid's November 10 to 19 closure (#1824) and online applications are open again. All 18 checked facts on our pages are confirmed. Still missing on the answer card: what to bring on q02, q04, q26 and q29, and a next step that is not a call on q08. Journeys from search: 7 of 9 could be scored (was 1), 1 to 3 taps and 1 to 2 sites; from home, all nine are 1 to 3 taps on one site. [Run file](../content/findability/benchmark/2026-11-22.yaml) |
| 2026-11-29 | 8 of 9 | 7 of 9 (q01, q04, q05, q08, q25, q26, q29) | q03 water shutoff | Weekly run, our pages only; outside sources carried forward (the PDF is unchanged). No change. All 18 checked facts on our pages are confirmed. Our LIEAP dates are correct, but the page still reads as if the November 25 pre-LIEAP deadline is ahead (#2142). A December 15 warming shelter target seen in news headlines is a lead for #2023, not a confirmed fact. Journeys unchanged: from search, 7 of 9 scored; from home, every need is 1 to 3 taps on one site. [Run file](../content/findability/benchmark/2026-11-29.yaml) |
| 2026-12-06 | 7 of 9 | 6 of 9 (q04, q05, q08, q25, q26, q29) | q03 water shutoff | Monthly full run: outside sources re-scored. q01 heating help dropped: DoHS opened regular LIEAP on November 30 (through December 11 or until funds run out), and our page still says no date is posted (#2213, time-sensitive). The other 18 checked facts on our pages are confirmed. Outside sources say the same as on November 1; the Resource Guide PDF is unchanged, and its NewFIT phone differs from NewFIT's own page ([discovery](discoveries/2026-12-07-resource-guide-newfit-phone.md)). q02 still ties the WVU Graduate Education list. The utility's pages on payment plans are now gone (404), so q03 still needs a call. Journeys unchanged. [Run file](../content/findability/benchmark/2026-12-06.yaml) |
| 2026-12-13 | 8 of 9 | 7 of 9 (q01, q04, q05, q08, q25, q26, q29) | q03 water shutoff | Weekly run, our pages only; outside sources carried forward (PDF unchanged). q01 heating help meets the bar again: the LIEAP card now gives the November 30 to December 11 window as past and says Emergency LIEAP will be announced (#2213, #2215, #2279). All 18 checked facts on our pages are confirmed. Two small LIEAP card leftovers are noted on #2280. None of our pages appeared in the nine search journeys. [Run file](../content/findability/benchmark/2026-12-13.yaml) |
| 2026-12-20 | 7 of 9 | 6 of 9 (q01, q04, q05, q08, q26, q29) | q03 water shutoff | Weekly run, our pages only; outside sources carried forward (PDF unchanged). q25 eviction help dropped: Legal Aid WV's online applications are closed December 18, 2026 to January 4, 2027, and our page still says you can apply online (#2372, time-sensitive). The two LIEAP card leftovers on #2280 are fixed. 17 of 18 checked facts on our pages are confirmed (the 18th is that Legal Aid line). [Run file](../content/findability/benchmark/2026-12-20.yaml) |
| 2026-12-27 | 8 of 9 | 7 of 9 (q01, q04, q05, q08, q25, q26, q29) | q03 water shutoff | Weekly run, our pages only; outside sources carried forward (PDF unchanged). q25 eviction help meets the bar again: the Legal Aid card, now on /behind-on-rent/ (#2434), notes online applications are closed December 18 to January 4 (#2372, #2384). The heating and water answers on the rebuilt /utility-bills/ now sit in a "Do this now" box near the top, so their markers changed (compare words-before-answer with care). All 19 checked facts on our pages are confirmed (earlier rows said 18; q01 has three facts). [Run file](../content/findability/benchmark/2026-12-27.yaml) |

**First run, in plain words (2026-10-30).** Our pages beat every source on 7 of the 8 needs: they are about 30 KB against 300 KB to 5 MB for the other sources, the answer is on the page that opens for 6 of 8 needs, and they score 6 to 8 of 8 on the answer card against 1 to 6 for the others. The printed guide touches 7 of 8 needs (3 only in part) but gives names and phone numbers only, so for pantries, the clinic and the shelter you must call to learn the hours. Only one of our pages (where to stay tonight) clears the full bar. What holds the rest back:

- **Food this week (q02):** two taps in, and one provider instead of a list of pantries with days and hours. The city's PATHWAYS page lists pantry days for St. Ursula's and hours for Scott's Run.
- **A doctor without insurance (q05):** no page of our own; the free clinic sits on the dentist and medicine page. Ties the city's page, does not beat it. A page is planned in the Get care door (`/no-insurance/`).
- **Eviction help (q25):** the full Legal Aid card is two taps in on the Get through this month page. A link to its `#rent` section lands on a short paragraph with phone numbers only.
- **Water shutoff (q03):** the utility's site does not describe payment plans, so the key fact still needs a call.
- **What to bring** is missing on almost every source, ours included. Listing cards started showing it on 2026-10-30 (#159).
- **Plain language:** the dentist and medicine page opens at about grade 12.

### Reach: in-person listings by area

About 72% of residents live outside Morgantown city limits ([who lives here](playbook/audience-facts.md)). This counts where our in-person listings are, so the rural gap shows and can move (#834, from the [reach check](visibility/2026-10-31-reach-check.md)). It counts our listings, not people. Rerun it with each findability run: `python3 content/findability/reach.py`.

| Date | In-person listings | Morgantown | Rest of the county | Outside the county | Resources with an address |
|---|---|---|---|---|---|
| 2026-10-31 | 80 | 59 (74%) | 18 (22%) | 3 | 37 of 127, 30 of them in Morgantown |
| 2026-11-01 | 194 | 151 (78%) | 31 (16%) | 12 | 107 of 392, 86 of them in Morgantown |
| 2026-11-02, by Census place | 194 | 121 (62%) | 61 (31%) | 12 | 107 of 394, 64 of them in the city |
| 2026-11-08, by Census place | 203 | 126 (62%) | 64 (32%) | 13 | 114 of 437, 67 of them in the city |
| 2026-11-15, by Census place | 208 | 128 (62%) | 66 (32%) | 14 | 117 of 447, 69 of them in the city |
| 2026-11-22, by Census place | 208 | 128 (62%) | 66 (32%) | 14 | 117 of 447, 69 of them in the city |
| 2026-11-29, by Census place | 209 | 129 (62%) | 66 (32%) | 14 | 118 of 448, 70 of them in the city |
| 2026-12-06, by Census place | 209 | 129 (62%) | 66 (32%) | 14 | 118 of 448, 70 of them in the city |
| 2026-12-13, by Census place | 210 | 130 (62%) | 66 (31%) | 14 | 119 of 453, 71 of them in the city |
| 2026-12-20, by Census place | 210 | 130 (62%) | 66 (31%) | 14 | 119 of 453, 71 of them in the city |
| 2026-12-27, by Census place | 210 | 130 (62%) | 66 (31%) | 14 | 119 of 456, 71 of them in the city |

Until 2026-11-01, "Morgantown" meant a Morgantown mailing address, which also covers some close-in places outside city limits, so the share is not directly comparable to the 72%. Most of the rest-of-county listings are community centers and halls (11 of 18). On 2026-11-01 the count more than doubled, mostly in Morgantown, so the rest-of-county share fell from 22% to 16% even though the number of rest-of-county listings grew from 18 to 31 (19 of them community places). Westover has the most outside Morgantown (7).

**Since 2026-11-02 the count is by Census place, not mailing town (#1412).** `reach.py` looks up each address with the U.S. Census Bureau's free geocoder and counts it in the city, town or census-designated place it is in (lookups saved in [`content/findability/reach-places.yaml`](../content/findability/reach-places.yaml) with their dates). Same 194 listings, so the jump from 16% to 31% is the method, not new listings: of 155 listings with a Morgantown mailing address, 94 are in the city, 40 are elsewhere in the county (for example Mylan Park, Scott Avenue, and the Arnettsville and Clinton District libraries) and 21 the geocoder could not place. Those 21 are still counted by mailing town, so the city count may be a little high. Because the 72% also uses city limits, the two shares can now be compared. A match on a different street (the geocoder sometimes returns a near miss) is not used.

What the place count shows (2026-11-02):

- **Most rest-of-county listings are outside any town or named place** (40 of 61). Westover has 6, Star City 3, Blacksville 3, Cheat Lake 2 and Brookhaven none.
- **By topic, outside the city:** food help 2 resources, health care 5, housing and shelter 3, money, jobs and benefits 3.
- **Food pantries and meal sites are not counted yet.** They have no listing records (#1413). The DoHS office's address is only in its text, so it is not counted either; adding it waits for David because the record is high stakes.

### AI answers: monthly check (#1045)

Once a month we ask AI answer tools 10 persona questions and the site's name, and count whether the answer cites one of our pages and names the right local place. Only tools a session can reach for free and whose robots.txt allows it are checked; the others are listed in each run.

| Date | Tools checked | Answers that cite us | Right local place | Wrong facts quoted from our pages |
|---|---|---|---|---|
| [2026-11-14](visibility/2026-11-14-ai-answers.md) | Claude with web search | 0 of 11 | 7 of 10 | 0 |

## Level 2: Use (measured monthly, by hand)

Whether people use what we build, as aggregate page views only, never anything about a person. The visit counter is GoatCounter (#1352): free, no cookies, live since 2026-11-01.

**Where the numbers come from.** Nothing reads the counter on its own. Its dashboard needs a login, its robots.txt (`everythingmorgantown.goatcounter.com/robots.txt`) says `Disallow: /` to every robot, its public visitor-count JSON is turned off, and its read API needs a key, which we do not keep (checked 2026-11-02). So once a month David copies the totals from the dashboard into [`content/use/visits.yaml`](../content/use/visits.yaml): the date range, page views for the whole site, and page views for the main guides and doors. The file explains how. Every build checks it (`site/scripts/check-use.mjs`), and the [weekly scorecard](scorecard/README.md) shows the newest month in its Outcomes table.

**Counting rules** ([shared rules](measurement-plans/README.md#small-counts)):

- Any count from 1 to 9 is written "fewer than 10". The build fails on a smaller number.
- Totals under 100 come with a note that small numbers could be chance.
- A count is a floor. GoatCounter estimates ad blockers hide about a third of page views, and saved copies and AI apps are not counted ([analytics options](research/analytics-options.md)).
- Monthly, not weekly, for now: weekly counts per page would be small enough to show single visits.

| Month | Page views, whole site | Main guides and doors | Copied |
|---|---|---|---|
| November 2026 | 697 visits | Home 107, topics 31, calendar 26, where to stay tonight 17, money 10; help with food, utility bills, community, family, living here and care each fewer than 10 | 2026-12-07 |

GoatCounter labels its count "visits": a page counts once per visitor session, so reloads are not counted again ([`content/use/visits.yaml`](../content/use/visits.yaml)). The total is under 1,000 and most guides are under 10, so treat single pages as small numbers that could be chance.

Still not measured: calendar feed subscriptions, tool uses, searches on the site, and API or MCP calls.

## Level 3: Action (not measured yet)

Whether it led people to do something: volunteer sign-ups, voter registrations, program applications, event turnout, donations to local groups. To be measured through tagged outbound links (counted in aggregate) and numbers partner organizations choose to report. Asking partners is David's job. Until then: none. Link tags and the small-count rule are in [`docs/measurement-plans/`](measurement-plans/README.md#shared-counting-rules).

## Level 4: Recognition (not measured yet)

Whether the community says it helped: resident feedback, corrections and suggestions submitted, a local group linking to or using the work, news coverage. To be measured by logging each instance here with a date and a public link where one exists (never private individuals' names). Until then: none.
