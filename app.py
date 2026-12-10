from fastapi import FastAPI
from jobfeed.feed import load, search

app = FastAPI()
JOBS = load()   # load once at startup, not on every request

@app.get("/jobs")
def get_jobs(city: str | None = None, q: str | None = None):

    return search(JOBS, city=city, role_contains=q)