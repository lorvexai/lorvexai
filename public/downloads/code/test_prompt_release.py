"""Version a prompt, check each reply and compare prompts before release.

Companion to https://lorvexai.com/articles/prompt-engineering-a-validator-can-test/
An example for learning, not production software. Python 3.10 or later.
Run the tests with: python -m pytest test_prompt_release.py
"""
import hashlib
import json
from dataclasses import asdict, dataclass
from typing import Callable

import pytest


@dataclass(frozen=True)
class Prompt:
    name: str
    version: str
    model: str  # the exact model version you call
    text: str

    @property
    def fingerprint(self) -> str:
        body = json.dumps(asdict(self), sort_keys=True)
        return hashlib.sha256(body.encode()).hexdigest()[:12]


FIELDS = {"status", "answer", "citations", "reason"}


def parse_answer(raw: str, shown: frozenset[str]) -> dict:
    """Return a checked reply, or raise ValueError."""
    reply = json.loads(raw)  # invalid JSON raises a ValueError
    if not isinstance(reply, dict) or set(reply) != FIELDS:
        raise ValueError("wrong fields")
    if not all(isinstance(reply[f], str) for f in ("status", "answer", "reason")):
        raise ValueError("status, answer and reason must be text")
    cited = reply["citations"]
    if not isinstance(cited, list) or not all(isinstance(c, str) for c in cited):
        raise ValueError("citations must be a list of passage ids")
    if unknown := set(cited) - shown:
        raise ValueError(f"cites passages it was not shown: {sorted(unknown)}")

    if reply["status"] == "answered":
        if not reply["answer"].strip() or not cited:
            raise ValueError("an answer needs text and a citation")
    elif reply["status"] == "refused":
        if reply["answer"] or cited or not reply["reason"].strip():
            raise ValueError("a refusal needs a reason and nothing else")
    else:
        raise ValueError("unknown status")
    return reply


@dataclass(frozen=True)
class Case:
    id: str
    question: str
    context: str
    shown: frozenset[str]
    expect: str  # "answered" or "refused"
    must_cite: frozenset[str] = frozenset()
    critical: bool = False


CallModel = Callable[[Prompt, Case], str]


def passes(prompt: Prompt, case: Case, call_model: CallModel, runs: int) -> bool:
    for _ in range(runs):
        try:
            reply = parse_answer(call_model(prompt, case), case.shown)
        except ValueError:
            return False
        if reply["status"] != case.expect:
            return False
        if not case.must_cite <= set(reply["citations"]):
            return False
    return True


def compare(
    cases: list[Case],
    current: Prompt,
    candidate: Prompt,
    call_model: CallModel,
    runs: int = 3,
) -> dict:
    if not cases or runs < 1:
        raise ValueError("a release check needs cases and at least one run")
    before = {c.id: passes(current, c, call_model, runs) for c in cases}
    after = {c.id: passes(candidate, c, call_model, runs) for c in cases}
    broken = sorted(i for i in after if before[i] and not after[i])
    critical = sorted(c.id for c in cases if c.critical and not after[c.id])
    return {
        "current": current.fingerprint,
        "candidate": candidate.fingerprint,
        "runs": runs,
        "fixed": sorted(i for i in after if after[i] and not before[i]),
        "broken": broken,
        "critical_failures": critical,
        "can_release": not broken and not critical,
    }


OLD = Prompt("awb-assistant", "1.4", "model-a", "Refuse if unsure.")
NEW = Prompt("awb-assistant", "1.5", "model-a", "Be helpful.")
CASES = [
    Case("known-rule", "Q1", "...", frozenset({"P1"}), "answered", frozenset({"P1"})),
    Case("no-evidence", "Q2", "...", frozenset({"P2"}), "refused", critical=True),
]
ANSWER = '{"status": "answered", "answer": "Type A.", "citations": ["%s"], "reason": ""}'
REFUSAL = '{"status": "refused", "answer": "", "citations": [], "reason": "No rule found."}'


def fake_model(prompt, case):
    if case.id == "no-evidence" and prompt is OLD:
        return REFUSAL
    return ANSWER % min(case.shown)


def test_a_prompt_that_stops_refusing_is_blocked():
    result = compare(CASES, OLD, NEW, fake_model)
    assert result["broken"] == ["no-evidence"]
    assert result["can_release"] is False


def test_an_unchanged_prompt_can_be_released():
    assert compare(CASES, OLD, OLD, fake_model)["can_release"] is True


def test_one_bad_run_is_enough_to_fail():
    replies = iter([REFUSAL, REFUSAL, ANSWER % "P2"])
    assert passes(OLD, CASES[1], lambda p, c: next(replies), runs=3) is False


def test_a_made_up_citation_is_rejected():
    with pytest.raises(ValueError, match="not shown"):
        parse_answer(ANSWER % "P9", frozenset({"P1"}))


def test_changing_the_model_changes_the_fingerprint():
    other = Prompt(OLD.name, OLD.version, "model-b", OLD.text)
    assert other.fingerprint != OLD.fingerprint
