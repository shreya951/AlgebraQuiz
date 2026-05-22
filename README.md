# AlgebraQuiz

A web-based algebra practice app for 7th–8th graders. Work through 10-question quiz sessions drawn from a curated question bank, get instant per-question feedback, and see your final score — no login required.

## Tech stack

| Layer | Technology |
|-------|-----------|
| Backend | Python + Flask |
| Question bank | JSON flat file (`data/questions.json`) |
| Frontend | Vanilla HTML / CSS / JavaScript |
| Tests | pytest |

## Prerequisites

- Python 3.10 or newer
- pip

## Setup

```bash
# 1. Clone the repo
git clone https://github.com/shreya951/AlgebraQuiz.git
cd AlgebraQuiz

# 2. Install dependencies
pip install -r requirements.txt

# 3. Start the server
python app.py
```

Then open **http://localhost:5000** in your browser.

## How to use

1. **Homepage** — click **Start Quiz** to begin a new 10-question session.
2. **Quiz page** — one question appears at a time. Select a choice, then click **Check Answer**.
3. **Feedback** — the correct answer highlights green; an incorrect pick highlights red. A message confirms right or wrong.
4. **Navigation** — click **Next Question** to advance. After the last question, click **See Results**.
5. **Results screen** — shows your score and an encouraging message. Click **Try Again** to start a fresh quiz or **Home** to return to the homepage.

## Question bank

All 30 questions live in [data/questions.json](data/questions.json). Each entry follows this schema:

```json
{
  "id": 1,
  "text": "Solve for x:  x + 5 = 12",
  "choices": ["x = 5", "x = 7", "x = 17", "x = 6"],
  "answer": 1,
  "difficulty": 1,
  "explanation": "Subtract 5 from both sides: x = 12 − 5 = 7"
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | integer | Unique question identifier |
| `text` | string | The question prompt |
| `choices` | string[4] | Four answer options |
| `answer` | integer (0–3) | Index of the correct choice |
| `difficulty` | integer (1–3) | 1 = Easy, 2 = Medium, 3 = Hard |
| `explanation` | string | Step-by-step solution shown after answering |

Quiz sessions are distributed ~40% easy, ~40% medium, ~20% hard and sorted by difficulty so questions get progressively harder.

## API

| Method | Route | Description |
|--------|-------|-------------|
| `GET` | `/` | Homepage |
| `GET` | `/quiz` | Quiz page |
| `GET` | `/api/quiz?count=10` | Returns a JSON array of quiz questions (`count` 1–20, default 10) |

## Project structure

```
AlgebraQuiz/
├── app.py               # Flask routes
├── quiz.py              # Question selection logic
├── requirements.txt
├── data/
│   └── questions.json   # Question bank
├── static/
│   ├── css/style.css
│   └── js/quiz.js
└── templates/
    ├── index.html       # Homepage
    └── quiz.html        # Quiz page
```

## Adding questions

Open `data/questions.json` and append a new object following the schema above. No server restart is needed between edits — the file is read on each request.
