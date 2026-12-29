"""Stop an AI agent's search loop, and control the steps from draft to release.

Companion to https://lorvexai.com/articles/loops-and-graphs-for-ai-agents/
An example for learning, not production software. Python 3.10 or later.
Run the tests with: python -m pytest test_loop_and_graph.py
"""
import hashlib
from dataclasses import dataclass, replace
from typing import Callable

import pytest


# Part 1: the loop

def gather(
    next_query: Callable[[dict[str, str], tuple[str, ...]], str],  # the model
    search: Callable[[str], dict[str, str]],  # returns passages by id
    enough: Callable[[dict[str, str]], bool],  # a check in code, not the model
    *,
    max_steps: int = 6,
    max_empty: int = 2,
) -> tuple[str, dict[str, str], tuple[str, ...]]:
    evidence: dict[str, str] = {}
    tried: tuple[str, ...] = ()
    empty = 0

    for _ in range(max_steps):
        query = " ".join(next_query(evidence, tried).lower().split())
        if query in tried:
            return "repeated_search", evidence, tried
        tried += (query,)

        new = {k: v for k, v in search(query).items() if k not in evidence}
        evidence |= new
        if enough(evidence):
            return "enough", evidence, tried

        empty = 0 if new else empty + 1
        if empty == max_empty:
            return "nothing_new", evidence, tried

    return "step_limit", evidence, tried


# Part 2: the graph

MOVES = {
    ("drafted", "verify"): "verified",
    ("drafted", "send_back"): "returned",
    ("verified", "approve"): "approved",
    ("verified", "send_back"): "returned",
    ("returned", "redraft"): "drafted",
    ("approved", "release"): "released",
    ("approved", "send_back"): "returned",
    ("drafted", "hand_over"): "with_person",
    ("returned", "hand_over"): "with_person",
    ("verified", "hand_over"): "with_person",
}


def digest(text: str) -> str:
    return hashlib.sha256(text.encode()).hexdigest()


@dataclass(frozen=True)
class Case:
    text: str
    author: str
    state: str = "drafted"
    approved: str = ""  # digest of the exact text that was approved
    redrafts: int = 0
    history: tuple[tuple[str, str, str], ...] = ()  # step, who, digest of the text


def move(
    case: Case,
    step: str,
    who: str,
    *,
    text: str | None = None,
    approvers: frozenset[str] = frozenset(),
    max_redrafts: int = 2,
) -> Case:
    if (case.state, step) not in MOVES:
        raise ValueError(f"cannot {step} from {case.state}")
    if step in {"verify", "approve"} and who == case.author:
        raise PermissionError("the author cannot check their own work")
    if step == "approve" and who not in approvers:
        raise PermissionError(f"{who} is not an approver")
    if step == "redraft" and case.redrafts == max_redrafts:
        raise ValueError("redraft limit reached, hand over to a person")
    if step == "redraft" and not text:
        raise ValueError("a redraft needs new text")

    new_text = text if text is not None else case.text
    if step == "release" and digest(new_text) != case.approved:
        raise ValueError("this is not the text that was approved")
    if step not in {"redraft", "release"} and new_text != case.text:
        raise ValueError("only a redraft can change the text")

    return replace(
        case,
        text=new_text,
        author=who if step == "redraft" else case.author,
        state=MOVES[case.state, step],
        approved=digest(new_text) if step == "approve" else case.approved,
        redrafts=case.redrafts + (step == "redraft"),
        history=case.history + ((step, who, digest(new_text)),),
    )


# Tests for the loop

LIBRARY = {
    "scope": {"P1": "Applies to banks."},
    "limit": {"P2": "The limit is 25%."},
    "limit exceptions": {"P2": "The limit is 25%."},
}


def run(queries, needed=frozenset({"P1", "P2"}), **settings):
    plan = iter(queries)
    return gather(
        lambda evidence, tried: next(plan),
        lambda q: LIBRARY.get(q, {}),
        lambda evidence: needed <= set(evidence),
        **settings,
    )


def test_it_stops_as_soon_as_the_evidence_is_enough():
    reason, evidence, tried = run(["scope", "limit", "never reached"])
    assert reason == "enough" and set(evidence) == {"P1", "P2"}
    assert tried == ("scope", "limit")


def test_a_repeated_search_stops_the_loop():
    reason, _, tried = run(["scope", "  SCOPE "])
    assert reason == "repeated_search" and tried == ("scope",)


def test_two_searches_with_nothing_new_stop_the_loop():
    reason, evidence, _ = run(["limit", "limit exceptions", "unknown", "scope"])
    assert reason == "nothing_new" and set(evidence) == {"P2"}


def test_the_step_limit_is_the_last_resort():
    reason, _, tried = run(["scope", "a"], max_steps=2)
    assert reason == "step_limit" and len(tried) == 2


# Tests for the graph

APPROVERS = frozenset({"priya"})


def verified():
    return move(Case(text="Draft one", author="assistant"), "verify", "checker")


def test_the_full_route_reaches_release():
    case = move(verified(), "approve", "priya", approvers=APPROVERS)
    case = move(case, "release", "system")
    assert case.state == "released"
    assert [(step, who) for step, who, _ in case.history] == [
        ("verify", "checker"), ("approve", "priya"), ("release", "system")
    ]


def test_verification_cannot_be_skipped():
    with pytest.raises(ValueError, match="cannot approve from drafted"):
        move(Case(text="Draft", author="assistant"), "approve", "priya", approvers=APPROVERS)


def test_the_author_cannot_verify_or_approve():
    with pytest.raises(PermissionError, match="own work"):
        move(Case(text="Draft", author="assistant"), "verify", "assistant")
    case = Case(text="Draft", author="priya", state="verified")
    with pytest.raises(PermissionError, match="own work"):
        move(case, "approve", "priya", approvers=APPROVERS)


def test_only_a_named_approver_can_approve():
    with pytest.raises(PermissionError, match="not an approver"):
        move(verified(), "approve", "sam", approvers=APPROVERS)


def test_changing_the_text_after_approval_blocks_release():
    case = move(verified(), "approve", "priya", approvers=APPROVERS)
    with pytest.raises(ValueError, match="not the text that was approved"):
        move(case, "release", "system", text="Draft one, with a small edit")


def test_an_edit_after_approval_needs_a_new_check_and_a_new_approval():
    case = move(verified(), "approve", "priya", approvers=APPROVERS)
    case = move(case, "send_back", "sam")
    case = move(case, "redraft", "sam", text="Draft one, with a small edit")
    with pytest.raises(ValueError, match="cannot release from drafted"):
        move(case, "release", "system")
    case = move(case, "verify", "checker")
    case = move(case, "approve", "priya", approvers=APPROVERS)
    assert move(case, "release", "system").text == "Draft one, with a small edit"


def test_a_redraft_must_be_verified_again():
    case = move(verified(), "send_back", "priya")
    case = move(case, "redraft", "assistant", text="Draft two")
    assert case.state == "drafted"
    with pytest.raises(ValueError, match="cannot approve"):
        move(case, "approve", "priya", approvers=APPROVERS)


def test_the_redraft_limit_leads_to_a_person():
    case = Case(text="Draft", author="assistant", state="returned", redrafts=2)
    with pytest.raises(ValueError, match="hand over"):
        move(case, "redraft", "assistant", text="Draft three")
    assert move(case, "hand_over", "system").state == "with_person"
