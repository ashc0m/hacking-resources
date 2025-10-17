from __future__ import annotations

import asyncio
from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List, Optional

from fastapi import Depends, FastAPI, HTTPException, Query, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse, RedirectResponse
from pydantic import BaseModel
from sse_starlette.sse import EventSourceResponse
from starlette.staticfiles import StaticFiles

from .cache import AsyncResultCache, result_cache
from .dedupe import inflight_dedupe
from .generator import generate_algorithm_packs, stream_algorithm_packs
from .ratelimit import SimpleRateLimitMiddleware
from .types import AlgorithmSnippet, GenerateRequest, GenerateResponse


app = FastAPI(title="Algorithm Pack Generator", version="1.0.0")

# Middlewares
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.add_middleware(SimpleRateLimitMiddleware, limit=60, window_seconds=60)


# Serve static UI from /web at /ui to avoid shadowing /api
ROOT_DIR = Path(__file__).resolve().parents[2]
WEB_DIR = ROOT_DIR / "web"
if WEB_DIR.exists():
    app.mount("/ui", StaticFiles(directory=str(WEB_DIR), html=True), name="web")


@app.get("/")
async def root_redirect() -> RedirectResponse:
    return RedirectResponse(url="/ui/")


@app.get("/api/health")
async def health() -> Dict[str, str]:
    return {"status": "ok"}


class BatchRequest(BaseModel):
    requests: List[GenerateRequest]


async def _compute_response(payload: GenerateRequest) -> GenerateResponse:
    items = generate_algorithm_packs(
        payload.keyword, payload.count, payload.boost, payload.seed
    )
    idem_key = payload.idempotencyKey or AsyncResultCache.make_cache_key(payload.model_dump())
    return GenerateResponse(
        idempotencyKey=idem_key, generatedAt=datetime.utcnow(), items=items
    )


@app.post("/api/generate", response_model=GenerateResponse)
async def generate_endpoint(req: GenerateRequest) -> GenerateResponse:
    # Cache + dedupe based on idempotency key or payload hash
    cache_key = req.idempotencyKey or AsyncResultCache.make_cache_key(req.model_dump())

    async def task() -> GenerateResponse:
        return await _compute_response(req)

    async def compute_and_return() -> GenerateResponse:
        return await result_cache.get_or_set(cache_key, lambda: inflight_dedupe.run(cache_key, task))

    try:
        return await compute_and_return()
    except Exception as exc:  # noqa: BLE001
        raise HTTPException(status_code=500, detail=str(exc))


@app.get("/api/generate/stream")
async def generate_stream(
    keyword: Optional[str] = None,
    count: int = Query(3, ge=1, le=20),
    boost: int = Query(1, ge=1, le=5),
    seed: Optional[int] = None,
    idempotencyKey: Optional[str] = None,
):
    # Stream items as Server-Sent Events
    payload = GenerateRequest(keyword=keyword, count=count, boost=boost, seed=seed, idempotencyKey=idempotencyKey)
    cache_key = payload.idempotencyKey or AsyncResultCache.make_cache_key(payload.model_dump())

    async def event_gen():
        # Try cache first
        try:
            cached = await result_cache.get_or_set(
                cache_key,
                lambda: inflight_dedupe.run(
                    cache_key,
                    lambda: _compute_response(payload),
                ),
            )
            # If in cache already, send items quickly
            for idx, item in enumerate(cached.items, start=1):
                yield {
                    "event": "item",
                    "data": {
                        "index": idx,
                        "total": len(cached.items),
                        "snippet": item.model_dump(),
                    },
                }
            yield {"event": "done", "data": {"total": len(cached.items)}}
            return
        except Exception:
            # Fallback to on-the-fly generation
            pass

        for event_type, data in stream_algorithm_packs(keyword, count, boost, seed):
            yield {"event": event_type, "data": data}
            await asyncio.sleep(0)  # allow loop to breathe

    return EventSourceResponse(event_gen())


@app.post("/api/generate/batch")
async def generate_batch(batch: BatchRequest) -> List[GenerateResponse]:
    tasks: List[asyncio.Task[GenerateResponse]] = []

    async def handle_one(r: GenerateRequest) -> GenerateResponse:
        cache_key = r.idempotencyKey or AsyncResultCache.make_cache_key(r.model_dump())
        return await result_cache.get_or_set(cache_key, lambda: inflight_dedupe.run(cache_key, lambda: _compute_response(r)))

    for r in batch.requests:
        tasks.append(asyncio.create_task(handle_one(r)))

    results = await asyncio.gather(*tasks, return_exceptions=False)
    return results
