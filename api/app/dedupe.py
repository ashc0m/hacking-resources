from __future__ import annotations

import asyncio
from typing import Any, Awaitable, Callable, Dict


class InflightRequestDedupe:
    def __init__(self) -> None:
        self._inflight: Dict[str, asyncio.Future[Any]] = {}
        self._lock = asyncio.Lock()

    async def run(self, key: str, task_factory: Callable[[], Awaitable[Any]]) -> Any:
        async with self._lock:
            existing = self._inflight.get(key)
            if existing is not None and not existing.done():
                return await existing
            future: asyncio.Future[Any] = asyncio.get_event_loop().create_future()
            self._inflight[key] = future
        try:
            result = await task_factory()
            future.set_result(result)
            return result
        except Exception as exc:  # noqa: BLE001
            future.set_exception(exc)
            raise
        finally:
            async with self._lock:
                # Clean up completed futures
                current = self._inflight.get(key)
                if current is not None and current.done():
                    self._inflight.pop(key, None)


inflight_dedupe = InflightRequestDedupe()
