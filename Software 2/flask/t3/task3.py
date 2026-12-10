import json
from flask import Blueprint, jsonify, request
from t2.task2 import dictionary_lock, dictionary_path, read_words

additions = Blueprint("additions", __name__)

@additions.route("/add", methods=["GET", "POST"])
def add_word():
    data = request.get_json(silent=True) if request.is_json else request.values
    if data is None or not hasattr(data, "get"):
        return jsonify(error="Enter an English and a Finnish word"), 400
    english = data.get("en")
    finnish = data.get("fi")
    if not isinstance(english, str) or not isinstance(finnish, str):
        return jsonify(error="Enter an English and a Finnish word"), 400
    english = english.strip().lower()
    finnish = finnish.strip()
    if not english or not finnish:
        return jsonify(error="Enter an English and a Finnish word"), 400
    with dictionary_lock:
        words = read_words()
        words[english] = finnish
        temp = dictionary_path.with_suffix(".tmp")
        temp.write_text(json.dumps(words, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        temp.replace(dictionary_path)
    return jsonify(English=english, Finnish=finnish)
