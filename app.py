import json
import os

from flask import Flask, jsonify, render_template, request

from quiz import select_questions

app = Flask(__name__)

DATA_PATH = os.path.join(os.path.dirname(__file__), "data", "questions.json")


def get_questions() -> list[dict]:
    with open(DATA_PATH, encoding="utf-8") as f:
        return json.load(f)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/quiz")
def quiz():
    return render_template("quiz.html")


@app.route("/api/quiz")
def api_quiz():
    count = request.args.get("count", 10, type=int)
    count = max(1, min(count, 20))
    questions = get_questions()
    selected = select_questions(questions, count)
    return jsonify({"questions": selected, "count": len(selected)}), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)
