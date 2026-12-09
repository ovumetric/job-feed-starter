# NOTES

1. **Broke: `min_years`.** It took the last number in the text, so "0-2 yrs" scored 2 and "1-3 years" scored 3. About 64 posts open to freshers were dropped. Changed it to take the first number.
2. **Broke: `normalize_city`.** The alias keys are lowercase but the lookup used the text as written, so only "bangalore" matched. Gurgaon, Delhi and Navi Mumbai stayed unmerged. Changed the lookup to use the lowercased text and collapse extra spaces.
3. **Broke: `dedupe`.** The key used raw text, so case differences and aliases (Delhi vs New Delhi) hid duplicates. Changed the key to lowercased company and title plus the normalized city. The URL is not in the key, because the same job reposted with a tracking param is still one job.
4. **How I found them.** I explored the data in `explore/explore.ipynb` before changing code. I tested a few wrong guesses first (the `is_fresher` threshold, `.title()`, dates/URLs causing duplicates) and ruled them out.
5. **Order mattered.** The `dedupe` fix depends on the city fix, so I did them in that order.
6. **Result.** All 3 tests pass with the test file unchanged. Feed: 325 posts, 231 after dedupe (was 266), 164 fresher posts (was 132).
7. **AI use.** I mapped the problem, wrote the tests, and explored the data. I used agent to help write the code, but I verified it and made changes to it. I also used ChatGPT to help write this note. Some of the code was already written by the starter kit, and I did not change it.
Important: I did not use AI to explore the data or to find the bugs, since the AI usage was allowed I did not write the code mannualy, instead used my exploration and solutions for the bugs to generate the code using AI.