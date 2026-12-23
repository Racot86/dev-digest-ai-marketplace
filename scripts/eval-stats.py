#!/usr/bin/env python3
"""Per-case medians from a `claude plugin eval --keep-temp` result. Usage: eval-stats.py <output-dir>"""
import json, statistics, sys
from pathlib import Path


def walk(node, messages, tools):
    if isinstance(node, dict):
        usage, mid = node.get("usage"), node.get("id")
        if isinstance(usage, dict) and isinstance(mid, str) and mid.startswith("msg_"):
            kept = messages.setdefault(mid, {})
            for key, value in usage.items():
                if isinstance(value, int):
                    kept[key] = max(value, kept.get(key, 0))
        if node.get("type") == "tool_use" and "id" in node:
            tools.add(node["id"])
        for value in node.values():
            walk(value, messages, tools)
    elif isinstance(node, list):
        for value in node:
            walk(value, messages, tools)


def run_stats(run):
    messages, tools = {}, set()
    models = {}
    for line in Path(run["tracePath"]).read_text().splitlines():
        try:
            event = json.loads(line)
        except json.JSONDecodeError:
            continue
        walk(event, messages, tools)
        if event.get("type") == "result":
            models = event.get("modelUsage") or models  # cumulative, includes subagents
    total = lambda key: sum(m.get(key, 0) for m in models.values())
    return {
        "cost": run["costUsd"], "seconds": run["durationSeconds"], "passed": run["passed"],
        "input": total("inputTokens"), "output": total("outputTokens"),
        "cache_read": total("cacheReadInputTokens"), "cache_write": total("cacheCreationInputTokens"),
        "api_calls": len(messages), "tool_calls": len(tools),
    }


result = json.loads((Path(sys.argv[1]) / "aggregate-result.json").read_text())
for case in result["cases"]:
    runs = [run_stats(run) for run in case["arms"]["with"]]
    med = {k: statistics.median(r[k] for r in runs) for k in runs[0] if k != "passed"}
    print(case["name"], f"pass {sum(r['passed'] for r in runs)}/{len(runs)}",
          " ".join(f"{k}={round(v, 3)}" for k, v in med.items()), f"total_cost={sum(r['cost'] for r in runs):.3f}")
