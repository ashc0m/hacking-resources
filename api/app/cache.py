from __future__ import annotations

import asyncio
import hashlib
import json
from typing import Any, Awaitable, Callable, Dict

from cachetools import TTLCache


class AsyncResultCache:
    def __init__(self, maxsize: int = 1024, ttl_seconds: int = 300) -> None:
        self._cache: TTLCache[str, Any] = TTLCache(maxsize=maxsize, ttl=ttl_seconds)
        self._lock = asyncio.Lock()

    async def get_or_set(self, key: str, compute_coro_factory: Callable[[], Awaitable[Any]]) -> Any:
        async with self._lock:
            if key in self._cache:
                return self._cache[key]
        # Compute outside lock
        value = await compute_coro_factory()
        async with self._lock:
            self._cache[key] = value
        return value

    @staticmethod
    def make_cache_key(data: Dict[str, Any]) -> str:
        payload = json.dumps(data, sort_keys=True, separators=(",", ":"))
        return hashlib.sha256(payload.encode("utf-8")).hexdigest()


result_cache = AsyncResultCache(maxsize=2048, ttl_seconds=600)
