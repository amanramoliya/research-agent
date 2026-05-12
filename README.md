# Multi-Source Research Agent

LangGraph + FastAPI SSE + Next.js research workspace with live progress streaming and Redis caching.

## Requirement Checklist

- LangGraph graph with three specialist sub-agents: search, summarise, synthesise.
- Supervisor node orchestrates the agent sequence.
- FastAPI SSE endpoint streams each graph step to the frontend.
- Next.js + TypeScript UI consumes EventSource updates in real time.
- Redis caches recent topics and returns cached reports for repeated queries.
- Web search is handled through Tavily.

## Run Locally

1. Start Redis:

```bash
docker compose up -d redis
```

2. Start the backend:

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload
```

3. Start the frontend:

```bash
cd frontend
npm run dev
```

4. Open the frontend at `http://localhost:3000`.

## Environment

Create `backend/.env` with:

```bash
OPENROUTER_API_KEY=...
TAVILY_API_KEY=...
REDIS_URL=redis://localhost:6379/0
RESEARCH_CACHE_TTL_SECONDS=3600
```

## Demo Video Checklist

Record a 10-15 minute walkthrough showing:

- Redis, FastAPI, and Next.js running.
- A new topic streaming progress through the UI.
- Source count, notes count, elapsed time, and final report updating.
- The same topic entered again and returned from Redis cache.
- Sidebar History, Reports, and Settings views working.
