# NOTES

1. **`min_years` broke.** It took the last number, so "0-2 yrs" scored 2 and "1-3 years" scored 3. About 64 fresher-friendly posts were dropped. Now it takes the first number.

2. **`normalize_city` broke.** Alias keys are lowercase but the lookup used the original text, so only "bangalore" matched. Now it looks up the lowercased text.

3. **`dedupe` broke.** The key used raw text, so case differences and aliases (Delhi vs New Delhi) hid duplicates. Now the key is lowercased company and title plus the normalized city. URL stays out of the key.

4. **Result.** The 3 tests pass, test file unchanged. 325 posts, 231 after dedupe (was 266), 164 fresher (was 132).

5. **My first `search()` was wrong.** It skipped dedupe and returned 224 / 325 instead of 164 / 231, and was unsorted. Fixed by starting from the deduped feed and sorting newest first (for the second correct approach I took help of AI to understand the looping and sorting logic).

6. **AI use.** I mapped the problem, wrote the tests, and explored the data. I used agent to help write the code, but I verified it and made changes to it. Some of the code was already written by the starter kit, and I did not change it. Since the AI usage was allowed I did not write the code mannualy, instead used my exploration and architecture to generate the code using AI.

7. **Track and endpoint.** Backend. `search(jobs, city, role_contains, fresher_only)` is in `jobfeed/feed.py`; it dedupes first, filters on the normalized city and a case-insensitive title match, and returns newest first. `GET /jobs?city=&q=` in `app.py` (FastAPI) calls it. I checked /jobs (164), city=Pune&q=analyst (1), city=bangalore, and city=Chennai ([]). Deployed: live at <https://job-feed-starter-bay-gamma.vercel.app/> and <https://job-feed-starter.onrender.com/jobs?city=Pune&q=analyst>.

8. **Left as is / not done:** Navi Mumbai merges into Mumbai (the starter's alias map), so city=Mumbai also returns Navi Mumbai posts. For duplicates the code keeps the first one it sees, not the newest. The API has no `fresher_only` parameter, because the task only asked for `city` and `q`. Posts like "Senior Software Engineer" with 0-1 years are in the data and I did not clean them. My first `search()` skipped dedupe and sorting; I replaced it.