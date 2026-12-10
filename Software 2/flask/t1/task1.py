from math import isqrt
from flask import Blueprint, jsonify

primes = Blueprint("primes", __name__)

@primes.get("/prime_number/<int(signed=True):number>")
def prime_number(number):
    prime = number >= 2
    if prime:
        for divisor in range(2, isqrt(number) + 1):
            if number % divisor == 0:
                prime = False
                break
    return jsonify(Number=number, isPrime=prime)
