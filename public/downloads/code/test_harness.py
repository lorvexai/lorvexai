"""Check every tool call an AI model asks for, and record what happened.

Companion to https://lorvexai.com/articles/harness-engineering-for-ai-assistants/
An example for learning, not production software. Python 3.10 or later.
Run the tests with: python -m pytest test_harness.py
"""
from dataclasses import dataclass, field
from typing import Any, Callable


@dataclass(frozen=True)
class Tool:
    run: Callable[..., str]
    params: dict[str, type]   # every argument it needs, and its type
    groups: frozenset[str]    # who may use it
    read_only: bool = True


@dataclass
class Harness:
    tools: dict[str, Tool]       # everything that exists
    task_tools: frozenset[str]   # the few this task needs
    user_groups: frozenset[str]  # taken from the login, never from the model
    enabled: Callable[[], bool]  # the off switch, checked before every attempt
    retries: int = 1
    log: list[dict] = field(default_factory=list)

    def call(self, name: str, args: dict[str, Any]) -> str | None:
        """Run a tool the model asked for, or return None."""
        reason = self._refusal(name, args)
        if reason:
            self._record(name, args, reason)
            return None

        tool = self.tools[name]
        attempts = 1 + (self.retries if tool.read_only else 0)
        for _ in range(attempts):
            if not self.enabled():
                self._record(name, args, "switched_off")
                return None
            try:
                result = tool.run(**args)
            except (TimeoutError, ConnectionError):
                self._record(name, args, "failed")
            else:
                self._record(name, args, "ok")
                return result
        return None

    def _refusal(self, name: str, args: dict[str, Any]) -> str | None:
        if name not in self.tools or name not in self.task_tools:
            return "not_allowed_for_task"
        tool = self.tools[name]
        if not tool.groups & self.user_groups:
            return "no_access"
        if set(args) != set(tool.params):
            return "wrong_arguments"
        if any(type(args[p]) is not kind for p, kind in tool.params.items()):
            return "wrong_arguments"
        return None

    def _record(self, name: str, args: dict[str, Any], outcome: str) -> None:
        self.log.append({"tool": name, "args": dict(args), "outcome": outcome})


def make(run=lambda query: "P1", *, name="search_rules", on=lambda: True, **changes):
    tool = Tool(run=run, params={"query": str}, groups=frozenset({"compliance"}),
                read_only=changes.pop("read_only", True))
    settings = dict(task_tools=frozenset({name}), user_groups=frozenset({"compliance"}))
    return Harness(tools={name: tool}, enabled=on, **{**settings, **changes})


def outcomes(h):
    return [entry["outcome"] for entry in h.log]


def test_an_allowed_call_runs_and_is_recorded():
    h = make()
    assert h.call("search_rules", {"query": "large exposures"}) == "P1"
    assert h.log == [
        {"tool": "search_rules", "args": {"query": "large exposures"}, "outcome": "ok"}
    ]


def test_a_tool_outside_the_task_never_runs():
    sent = []
    h = make(run=lambda query: sent.append(query), name="send_email", task_tools=frozenset())
    assert h.call("send_email", {"query": "to the regulator"}) is None
    assert sent == [] and outcomes(h) == ["not_allowed_for_task"]


def test_a_tool_that_does_not_exist_is_refused():
    h = make()
    assert h.call("delete_records", {}) is None
    assert outcomes(h) == ["not_allowed_for_task"]


def test_access_comes_from_the_user_not_the_model():
    h = make(user_groups=frozenset({"marketing"}))
    assert h.call("search_rules", {"query": "x"}) is None
    # Claiming a group in the arguments does not help.
    assert h.call("search_rules", {"query": "x", "group": "compliance"}) is None
    assert outcomes(h) == ["no_access", "no_access"]


def test_unexpected_arguments_are_refused():
    h = make()
    h.call("search_rules", {"query": "x", "limit": 9999})
    h.call("search_rules", {})
    h.call("search_rules", {"query": ["x"]})
    assert outcomes(h) == ["wrong_arguments"] * 3


def test_a_read_is_tried_again_and_both_attempts_are_logged():
    replies = iter([TimeoutError(), "P1"])

    def flaky(query):
        reply = next(replies)
        if isinstance(reply, Exception):
            raise reply
        return reply

    h = make(run=flaky)
    assert h.call("search_rules", {"query": "x"}) == "P1"
    assert outcomes(h) == ["failed", "ok"]


def test_a_write_is_never_repeated():
    def times_out(query):
        raise TimeoutError

    h = make(run=times_out, name="save_draft", read_only=False)
    assert h.call("save_draft", {"query": "x"}) is None
    assert outcomes(h) == ["failed"]


def test_the_off_switch_stops_the_next_attempt():
    state = {"on": True}

    def fails_as_someone_switches_off(query):
        state["on"] = False
        raise TimeoutError

    h = make(run=fails_as_someone_switches_off, on=lambda: state["on"])
    assert h.call("search_rules", {"query": "x"}) is None
    assert outcomes(h) == ["failed", "switched_off"]
