# Search understands sentences, not only topics

"we dont have enough to eat til payday" used to bring up diabetes first. The site search test scored 98.5%, but it mostly asks tidy questions.

## What shipped

- The search also compares what someone types with example sentences for 59 pages. No AI model runs, nothing typed leaves the phone, and it adds about 19 KB, loaded only when someone searches.
- `npm run say-test`: an exam written by a different agent from the one that wrote the sentences.

## Results

| Test | Word search only | With sentences |
|---|---|---|
| Final exam, 108 unseen sentences, right page in top 3 | 25% | 79.6% |
| Final exam, right page first | 13.9% | 70.4% |
| Site search test, 331 searches, top 3 | 98.5% | 98.8% |
| Site search test, right page first | 85.5% | 83.4% |

The last row is a small loss. On a phone slowed to a sixth of this computer's speed, setup took 62 ms and each search 9 ms.

A tiny word model (up to 1.5 MB) was tried first and did not find pages better, so it was left out.

## Limits

AI wrote both the sentences and the exam. Real people will be harder. One in five exam sentences still misses the top 3. Pages outside the 59 rely on the word search.

## Scoreboard

Level 1 Findability. Check on 2027-02-01: rerun both tests, and add sentences for the searches people really use (January experiment).
