import random


def select_questions(questions: list[dict], count: int) -> list[dict]:
    """Return `count` questions sorted easy → medium → hard (40/40/20 split)."""
    by_difficulty: dict[int, list[dict]] = {1: [], 2: [], 3: []}
    for q in questions:
        tier = q.get("difficulty", 1)
        if tier in by_difficulty:
            by_difficulty[tier].append(q)

    n_easy = max(1, round(count * 0.4))
    n_hard = max(1, round(count * 0.2))
    n_medium = max(1, count - n_easy - n_hard)

    easy = random.sample(by_difficulty[1], min(n_easy, len(by_difficulty[1])))
    medium = random.sample(by_difficulty[2], min(n_medium, len(by_difficulty[2])))
    hard = random.sample(by_difficulty[3], min(n_hard, len(by_difficulty[3])))

    selected = easy + medium + hard
    selected.sort(key=lambda q: q["difficulty"])
    return selected
