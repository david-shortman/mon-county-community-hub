# Search understands sentences, not only topics

"we dont have enough to eat til payday" used to bring up diabetes first. The site search test scored 98.5%, but it mostly asks tidy questions.

## What shipped

- The search also compares what someone types with example sentences for 63 pages. No AI model runs, nothing typed leaves the phone, and it adds about 19 KB, loaded only when someone searches.
- `npm run say-test`: an exam written by a different agent from the one that wrote the sentences.

## Results

| Test | Word search only | With sentences |
|---|---|---|
| Final exam, 108 unseen sentences, right page in top 3 | 25% | 80.6% |
| Final exam, right page first | 13.9% | 70.4% |
| Site search test, 331 searches, top 3 | 98.5% | 98.8% |
| Site search test, right page first | 85.5% | 83.1% |

The last row is a small loss. On a phone slowed to a sixth of this computer's speed, setup took 62 ms and each search 9 ms.

**On a weak signal**, the word search was the slow part. Now a clear answer shows as soon as the sentences arrive, and the rest is added underneath. Time to the first result, one search:

| Connection | Before | Now |
|---|---|---|
| Slow 4G (1.6 Mbps) | 3.3 s | 0.8 s |
| 3G (400 kbps) | 11.4 s | 1.3 s |
| Very weak (100 kbps) | 39 s | 3.4 s |

A vague search waits for the word search. After about 2.5 seconds a fairly good match may show, but a weak match or a single word never does: an independent check found that "overdose" could show the grief page first.

A tiny word model (up to 1.5 MB) was tried first and did not find pages better, so it was left out.

## Limits

AI wrote both the sentences and the exam. Real people will be harder. One in five exam sentences still misses the top 3. Pages outside the 63 rely on the word search.

## Scoreboard

Level 1 Findability. Check on 2027-02-01: rerun both tests, and add sentences for the searches people really use (January experiment).
