import json
from pathlib import Path
from threading import Lock
from flask import Blueprint, jsonify

translations = Blueprint("translations", __name__)
dictionary_path = Path(__file__).with_name("dictionary.json")
dictionary_lock = Lock()

def read_words():
    with dictionary_path.open(encoding="utf-8") as file:
        return json.load(file)

@translations.get("/translate/<word>")
def translate(word):
    english = word.strip().lower()
    words = read_words()
    if english not in words:
        return jsonify(error="Word not found"), 404
    return jsonify(English=english, Finnish=words[english])

@translations.get("/words")
def word_list():
    return jsonify(sorted(read_words()))
