from __future__ import annotations

from typing import List, Optional
from pydantic import BaseModel, Field
from datetime import datetime


class GenerateRequest(BaseModel):
    keyword: Optional[str] = Field(default=None, description="Seed keyword/topic for algorithm generation")
    count: int = Field(default=3, ge=1, le=20)
    boost: int = Field(default=1, ge=1, le=5, description="Depth/energy of expansion")
    seed: Optional[int] = Field(default=None, description="Deterministic seed for reproducibility")
    idempotencyKey: Optional[str] = Field(default=None, description="Client-provided idempotency key to dedupe requests")


class AlgorithmSnippet(BaseModel):
    name: str
    description: str
    pseudocode: str
    complexity: str
    language: str = "python"
    code: str
    tests: str
    tips: List[str] = []


class GenerateResponse(BaseModel):
    idempotencyKey: str
    generatedAt: datetime
    items: List[AlgorithmSnippet]
