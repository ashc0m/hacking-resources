from __future__ import annotations

import random
from typing import Dict, Iterable, List, Tuple

from .types import AlgorithmSnippet


def _choose_base_topics(keyword: str | None, count: int, rng: random.Random) -> List[str]:
    library = [
        "graph shortest path",
        "graph minimum spanning tree",
        "topological sort",
        "string pattern matching",
        "suffix array construction",
        "dynamic programming knapsack",
        "dynamic programming LIS",
        "binary indexed tree (Fenwick)",
        "segment tree with lazy propagation",
        "disjoint set union (Union-Find)",
        "matrix exponentiation",
        "number theory (sieve of Eratosthenes)",
        "fast Fourier transform (FFT)",
        "convex hull (Graham scan)",
        "line sweep (interval scheduling)",
        "Dijkstra with potentials",
        "A* search",
        "k-way merge",
        "reservoir sampling",
        "rolling hash (Rabin–Karp)",
    ]
    if keyword:
        library = [t for t in library if keyword.lower() in t.lower()] or library
    rng.shuffle(library)
    return library[:count]


def _make_snippet(topic: str, boost: int, rng: random.Random) -> AlgorithmSnippet:
    name = topic.title()

    details: List[str] = [
        "handle edge cases explicitly",
        "add input validation for robustness",
        "prefer iterators to avoid high memory usage",
        "reduce constant factors via precomputation",
        "profiling hotspots helps guide micro-optimizations",
        "choose appropriate data structures for expected operations",
    ]
    tips = rng.sample(details, k=min(boost + 1, len(details)))

    complexity_map: Dict[str, str] = {
        "graph shortest path": "O((V+E) log V) with binary heap",
        "graph minimum spanning tree": "O(E log V) with Kruskal/Prim",
        "topological sort": "O(V+E)",
        "string pattern matching": "O(n + m) with KMP",
        "suffix array construction": "O(n log n)",
        "dynamic programming knapsack": "O(nW) time, O(W) space",
        "dynamic programming LIS": "O(n log n)",
        "binary indexed tree (Fenwick)": "O(log n) per op",
        "segment tree with lazy propagation": "O(log n) per op",
        "disjoint set union (Union-Find)": "O(alpha(n)) amortized",
        "matrix exponentiation": "O(k^3 log n)",
        "number theory (sieve of Eratosthenes)": "O(n log log n)",
        "fast Fourier transform (FFT)": "O(n log n)",
        "convex hull (Graham scan)": "O(n log n)",
        "line sweep (interval scheduling)": "O(n log n)",
        "Dijkstra with potentials": "O((V+E) log V)",
        "A* search": "Depends on heuristic, often < Dijkstra",
        "k-way merge": "O(n log k)",
        "reservoir sampling": "O(n)",
        "rolling hash (Rabin–Karp)": "O(n + m)",
    }
    complexity = complexity_map.get(topic, "Varies by implementation")

    description = (
        f"Algorithm blueprint for {topic}. Includes rationale, pseudocode, complexity, and a Python stub."
    )

    pseudocode_lines: List[str] = [
        f"# {name}",
        "initialize data structures",
        "for each item in input:",
        "    relax/update state",
        "finalize and return result",
    ]

    # Boost level modulates detail depth
    for _ in range(max(0, boost - 1)):
        pseudocode_lines.insert(2, "validate inputs and handle corner cases")
        pseudocode_lines.insert(3, "precompute auxiliary structures if beneficial")

    pseudocode = "\n".join(pseudocode_lines)

    code_stub = f'''
from typing import Any, Iterable

def solve(input_data: Iterable[Any]) -> Any:
    """Solve {topic}. Replace pass with implementation."""
    # TODO: implement using the pseudocode steps
    raise NotImplementedError
'''.strip()

    tests = f"""
import pytest

def test_basic_case():
    # Replace with real tests for {topic}
    assert True

""".strip()

    return AlgorithmSnippet(
        name=name,
        description=description,
        pseudocode=pseudocode,
        complexity=complexity,
        code=code_stub,
        tests=tests,
        tips=tips,
    )


def generate_algorithm_packs(keyword: str | None, count: int, boost: int, seed: int | None) -> List[AlgorithmSnippet]:
    rng = random.Random(seed)
    topics = _choose_base_topics(keyword, count, rng)
    return [_make_snippet(topic, boost, rng) for topic in topics]


def stream_algorithm_packs(
    keyword: str | None,
    count: int,
    boost: int,
    seed: int | None,
) -> Iterable[Tuple[str, Dict]]:
    rng = random.Random(seed)
    topics = _choose_base_topics(keyword, count, rng)
    for idx, topic in enumerate(topics, start=1):
        snippet = _make_snippet(topic, boost, rng)
        yield (
            "item",
            {
                "index": idx,
                "total": len(topics),
                "snippet": snippet.model_dump(),
            },
        )
    yield ("done", {"total": len(topics)})
