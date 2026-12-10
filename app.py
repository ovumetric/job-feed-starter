from fastapi import FastAPI
from jobfeed.feed import load, search
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["GET"])

JOBS = load()

@app.get("/jobs")
def get_jobs(city: str | None = None, q: str | None = None):

    return search(JOBS, city=city, role_contains=q)