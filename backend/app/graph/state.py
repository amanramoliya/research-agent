from typing import NotRequired, TypedDict


class ResearchState(TypedDict):

    topic: str

    search_results: list

    summaries: list

    final_report: str

    progress_logs: list

    next_agent: NotRequired[str]
