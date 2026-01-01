import pytest

from billing.split import split_evenly


def test_two_payers():
    assert split_evenly(1000, ["a", "b"]) == {"a": 500, "b": 500}


def test_three_payers():
    assert split_evenly(900, ["a", "b", "c"]) == {"a": 300, "b": 300, "c": 300}


def test_requires_payers():
    with pytest.raises(ValueError):
        split_evenly(1000, [])
