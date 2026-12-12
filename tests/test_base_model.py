from datetime import datetime

from shared.base_model import CustomModel


class Event(CustomModel):
    occurred_at: datetime


def test_naive_datetime_is_serialized_as_utc():
    event = Event(occurred_at=datetime(2026, 12, 12, 19, 54, 28))

    assert event.model_dump(mode="json") == {
        "occurred_at": "2026-12-12T19:54:28+0000"
    }


def test_timezone_aware_datetime_preserves_its_timezone():
    event = Event(occurred_at=datetime.fromisoformat("2026-12-12T19:54:28+05:30"))

    assert event.model_dump(mode="json") == {
        "occurred_at": "2026-12-12T19:54:28+0530"
    }
