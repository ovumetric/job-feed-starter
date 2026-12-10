# Job feed: fresher jobs search

A small Python job feed with a search API and a mobile-first web page. It cleans `data/jobs.json` (325 posts) into a deduped, fresher-only feed, newest first.

**Live**
- API: https://job-feed-starter.onrender.com/jobs?city=Pune&q=analyst
- Web page (extra, outside the required track): https://job-feed-starter-bay-gamma.vercel.app/

The API runs on Render's free plan and sleeps when idle, so the first request can take about a minute.

## API

`GET /jobs`

| Parameter | Meaning |
|---|---|
| `city` | Optional. Case and alias insensitive, so `bangalore` matches Bengaluru. |
| `q` | Optional. Case-insensitive match on the job title. |

Returns a JSON list, newest first. Only fresher posts (minimum 0 or 1 year) are returned, with duplicates removed. Examples:

```
/jobs
/jobs?city=Pune&q=analyst
/jobs?city=bangalore
```

## Run it locally

Backend (repo root):

```
python -m venv .venv
.venv\Scripts\activate        # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python -m pytest -q           # 3 tests pass
uvicorn app:app --reload      # http://127.0.0.1:8000/jobs
```

Frontend (`web/`, Next.js + TypeScript):

```
cd web
copy .env.local.example .env.local     # macOS/Linux: cp
npm install
npm run dev                            # http://localhost:3000
```

`NEXT_PUBLIC_API_URL` in `.env.local` points the page at the API. It is read at build time, so rebuild after changing it.

## What's in the repo

- `jobfeed/feed.py`: `min_years`, `normalize_city`, `is_fresher`, `dedupe`, `fresher_feed`, and `search(jobs, city, role_contains, fresher_only)`.
- `app.py`: the FastAPI endpoint.
- `web/`: the Next.js page (city filter, search box, job cards).
- `tests/`: the starter tests, unchanged.
- `explore/explore.ipynb`: my exploration of the data before changing code.
- `NOTES.md`: what broke, what I changed, what I left out.

## Deploy

- API: Render web service from the repo root. Build `pip install -r requirements.txt`, start `uvicorn app:app --host 0.0.0.0 --port $PORT`.
- Web page: Vercel, root directory `web`, environment variable `NEXT_PUBLIC_API_URL` set to the Render URL.