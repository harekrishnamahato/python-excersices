from flask import Flask
from t1.task1 import primes
from t2.task2 import translations
from t3.task3 import additions

app = Flask(__name__)
app.register_blueprint(primes)
app.register_blueprint(translations)
app.register_blueprint(additions)

if __name__ == "__main__":
    app.run(port=3000)
