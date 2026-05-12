import hashlib
import json
import os
from typing import Any

import redis.asyncio as redis


REDIS_URL = os.getenv("REDIS_URL", "redis://localhost:6379/0")
CACHE_TTL_SECONDS = int(os.getenv("RESEARCH_CACHE_TTL_SECONDS", "3600"))

_client: redis.Redis | None = None


def normalize_topic(topic: str) -> str:
    return " ".join(topic.lower().strip().split())


def cache_key(topic: str) -> str:
    digest = hashlib.sha256(normalize_topic(topic).encode("utf-8")).hexdigest()
    return f"research:{digest}"


async def get_redis_client() -> redis.Redis:
    global _client

    if _client is None:
        _client = redis.from_url(
            REDIS_URL,
            encoding="utf-8",
            decode_responses=True,
        )

    return _client


async def get_cached_research(topic: str) -> dict[str, Any] | None:
    try:
        client = await get_redis_client()
        cached = await client.get(cache_key(topic))
    except redis.RedisError:
        return None

    if not cached:
        return None

    return json.loads(cached)


async def set_cached_research(topic: str, payload: dict[str, Any]) -> None:
    try:
        client = await get_redis_client()
        await client.set(
            cache_key(topic),
            json.dumps(payload),
            ex=CACHE_TTL_SECONDS,
        )
    except redis.RedisError:
        return
