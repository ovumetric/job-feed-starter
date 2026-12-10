"use client";
import { useEffect, useState } from "react";

type Job = {
  id: string;
  title: string;
  company: string;
  city: string;
  experience: string;
  posted_on: string;
  url: string;
};

type Status = "loading" | "ready" | "error";

const TONES = ["#E3F3EF", "#E8ECFB", "#FBEAE6", "#F4EEDC", "#EDE7F6", "#E4F0F7"];
const INKS = ["#0E7C6B", "#3B4CCA", "#B4442C", "#8A6A12", "#5B3FA0", "#1F6F96"];

function tone(name: string) {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 997;
  return { bg: TONES[h % TONES.length], fg: INKS[h % INKS.length] };
}

function shortDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });
}

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function Home() {
  const [city, setCity] = useState("");
  const [q, setQ] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [cities, setCities] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    const ctl = new AbortController();
    const timer = setTimeout(async () => {
      setStatus("loading");
      try {
        const params = new URLSearchParams();
        if (city) params.set("city", city);
        if (q.trim()) params.set("q", q.trim());
        const res = await fetch(`${API}/jobs?${params}`, { signal: ctl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: Job[] = await res.json();
        setJobs(data);
        // build the city list from the first unfiltered response
        if (!city && !q.trim()) {
          setCities([...new Set(data.map((j) => j.city))].sort());
        }
        setStatus("ready");
      } catch (e) {
        if (e instanceof Error && e.name !== "AbortError") setStatus("error");
      }
    }, 250); // wait for the person to stop typing
    return () => {
      clearTimeout(timer);
      ctl.abort();
    };
  }, [city, q]);

  return (
    <>
      <header className="hero">
        <div className="wrap">
          <h1>Jobs for freshers</h1>
          <p className="sub">Entry-level roles, newest first.</p>
          <div className="filters">
            <select value={city} onChange={(e) => setCity(e.target.value)} aria-label="City">
              <option value="">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by role, e.g. analyst"
              aria-label="Search by role"
            />
          </div>
        </div>
      </header>

      <main className="wrap">
        {status === "error" && (
          <p className="note">
            Can't reach the job service. Check that the API is running at {API}, then reload.
          </p>
        )}
        {status === "loading" && <p className="note">Loading jobs…</p>}
        {status === "ready" && (
          <>
            <p className="count">{jobs.length} {jobs.length === 1 ? "job" : "jobs"} found</p>
            {jobs.length === 0 && (
              <p className="note">No jobs match. Try another city or a shorter search.</p>
            )}
            <ul className="grid">
              {jobs.map((j) => {
                const t = tone(j.company);
                return (
                  <li key={j.id}>
                    <a className="card" href={j.url} target="_blank" rel="noopener noreferrer">
                      <div className="top">
                        <span className="logo" style={{ background: t.bg, color: t.fg }} aria-hidden="true">
                          {j.company[0]}
                        </span>
                        <div>
                          <span className="title">{j.title}</span>
                          <span className="company">{j.company}</span>
                        </div>
                      </div>
                      <div className="chips">
                        <span className="chip">{j.city}</span>
                        <span className="chip alt">{j.experience}</span>
                      </div>
                      <div className="foot">
                        <time dateTime={j.posted_on}>Posted {shortDate(j.posted_on)}</time>
                        <span className="apply">View job</span>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </main>
    </>
  );
}
