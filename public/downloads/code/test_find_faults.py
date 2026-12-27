"""Find which layer of an AI assistant failed, from a run record.

Companion to https://lorvexai.com/articles/five-layers-of-an-ai-assistant/
An example for learning, not production software. Python 3.10 or later.
Run the tests with: python -m pytest test_find_faults.py
"""
from collections import Counter
from dataclasses import dataclass, replace


@dataclass(frozen=True)
class Run:
    needed: frozenset[str]           # passages an expert says the answer needs
    shown: frozenset[str]            # passages the model was given
    cited: frozenset[str]            # passages the answer cites
    allowed_tools: frozenset[str]
    calls: tuple[tuple[str, str], ...]  # each tool call and its arguments
    hit_limit: bool                  # stopped by the step limit
    required_steps: frozenset[str]   # for example, verify and approve
    completed_steps: frozenset[str]
    released: bool                   # the user received the answer
    correct: bool                    # an expert's judgement


def find_faults(run: Run) -> list[tuple[str, str]]:
    faults: list[tuple[str, str]] = []

    if missing := run.needed - run.shown:
        faults.append(("context", f"never shown: {sorted(missing)}"))

    unsupported = run.cited - run.shown
    if unsupported and run.released:
        faults.append(("harness", f"unchecked citations: {sorted(unsupported)}"))
    if barred := {tool for tool, _ in run.calls} - run.allowed_tools:
        faults.append(("harness", f"tools not allowed: {sorted(barred)}"))

    if any(count > 1 for count in Counter(run.calls).values()):
        faults.append(("loop", "repeated an identical call"))
    if run.hit_limit and run.released:
        faults.append(("loop", "answered after reaching the step limit"))

    skipped = run.required_steps - run.completed_steps
    if skipped and run.released:
        faults.append(("graph", f"released without: {sorted(skipped)}"))

    if not run.correct and not faults:
        faults.append(("prompt or model", "right evidence, wrong answer"))

    return faults


GOOD = Run(
    needed=frozenset({"P1"}), shown=frozenset({"P1", "P2"}),
    cited=frozenset({"P1"}), allowed_tools=frozenset({"search"}),
    calls=(("search", "rule X"),), hit_limit=False,
    required_steps=frozenset({"verify"}),
    completed_steps=frozenset({"verify"}), released=True, correct=True,
)


def layers(run):
    return [layer for layer, _ in find_faults(run)]


def test_a_good_run_has_no_faults():
    assert layers(GOOD) == []


def test_the_right_rule_was_never_shown():
    run = replace(GOOD, shown=frozenset({"P2"}), cited=frozenset({"P2"}), correct=False)
    assert layers(run) == ["context"]


def test_an_invented_citation_got_through():
    assert layers(replace(GOOD, cited=frozenset({"P7"}), correct=False)) == ["harness"]


def test_a_blocked_answer_is_not_a_harness_fault():
    run = replace(GOOD, cited=frozenset({"P7"}), released=False)
    assert layers(run) == []


def test_it_kept_repeating_itself():
    run = replace(GOOD, calls=(("search", "rule X"),) * 3, hit_limit=True)
    assert layers(run) == ["loop", "loop"]


def test_verification_was_skipped():
    assert layers(replace(GOOD, completed_steps=frozenset())) == ["graph"]


def test_the_prompt_is_the_last_suspect():
    assert layers(replace(GOOD, correct=False)) == ["prompt or model"]
