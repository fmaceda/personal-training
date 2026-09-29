# Python

## What this covers
Python as an interview topic: core language semantics (typing, mutability, scoping/closures, iterators/generators), idiomatic data structure usage, OOP and functional features, standard library essentials (collections, itertools, functools), concurrency (threading/multiprocessing/asyncio, and the GIL's effect on each), and common performance/gotcha questions (mutable default arguments, `is` vs `==`, list/dict comprehensions vs loops).

## What interviews test
- **Language fundamentals**: dynamic typing, duck typing, scoping (LEGB), closures, decorators, context managers (`with`, `__enter__`/`__exit__`).
- **Data structures**: list/tuple/dict/set semantics and complexity, when to use `collections` types (`deque`, `defaultdict`, `Counter`, `namedtuple`).
- **OOP in Python**: classes, `__init__`/dunder methods, inheritance/MRO, properties, `@staticmethod` vs `@classmethod` — see [[oop-principles]] for the language-agnostic base.
- **Functional features**: generators/`yield`, comprehensions, `lambda`, `map`/`filter`/`functools.reduce`.
- **Concurrency**: GIL implications, `threading` vs `multiprocessing` vs `asyncio`, when each is appropriate.
- **Idiomatic gotchas**: mutable default arguments, shallow vs deep copy, `is` vs `==`, exception handling patterns (EAFP vs LBYL).
- **Coding problems**: algorithmic problems solved in Python, with correct use of built-ins and complexity analysis (see [[complexity-analysis]], [[problem-solving-framework]]).
