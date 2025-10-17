from __future__ import annotations

import time
from typing import Dict, List

from starlette.middleware.base import BaseHTTPMiddleware
from starlette.requests import Request
from starlette.responses import JSONResponse, Response


class SimpleRateLimitMiddleware(BaseHTTPMiddleware):
    def __init__(self, app, limit: int = 30, window_seconds: int = 60) -> None:
        super().__init__(app)
        self.limit = limit
        self.window = window_seconds
        self._ip_to_timestamps: Dict[str, List[float]] = {}

    async def dispatch(self, request: Request, call_next) -> Response:
        client_ip = request.client.host if request.client else "unknown"
        now = time.time()
        timestamps = self._ip_to_timestamps.get(client_ip, [])
        # Drop old entries
        cutoff = now - self.window
        timestamps = [ts for ts in timestamps if ts >= cutoff]
        if len(timestamps) >= self.limit:
            retry_after = int(timestamps[0] + self.window - now) + 1
            return JSONResponse(
                status_code=429,
                content={
                    "error": "rate_limited",
                    "message": "Too many requests",
                    "retry_after": retry_after,
                },
                headers={"Retry-After": str(retry_after)},
            )
        timestamps.append(now)
        self._ip_to_timestamps[client_ip] = timestamps
        response = await call_next(request)
        # Include simple limit headers
        remaining = max(self.limit - len(timestamps), 0)
        response.headers["X-RateLimit-Limit"] = str(self.limit)
        response.headers["X-RateLimit-Remaining"] = str(remaining)
        response.headers["X-RateLimit-Window"] = str(self.window)
        return response
