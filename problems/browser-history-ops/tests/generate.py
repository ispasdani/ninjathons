"""Hidden tests. Prints a JSON array of inputs; expected outputs come from the
reference solution. Fixed seed, so the tests never change by accident."""
import json
import random

rng = random.Random(20261006)

tests = [
    {
        "ops": [
            "home",
            "visit",
            "visit",
            "back",
            "back",
            "forward"
        ],
        "args": [
            "leetcode.com",
            "google.com",
            "facebook.com",
            "1",
            "1",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "back",
            "forward"
        ],
        "args": [
            "a.com",
            "b.com",
            "1",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "visit",
            "back",
            "forward",
            "forward"
        ],
        "args": [
            "x.com",
            "y.com",
            "z.com",
            "2",
            "1",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "back",
            "forward"
        ],
        "args": [
            "root.com",
            "1",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "visit",
            "visit",
            "back",
            "back",
            "back"
        ],
        "args": [
            "h.com",
            "a.com",
            "b.com",
            "c.com",
            "1",
            "1",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "forward",
            "back"
        ],
        "args": [
            "p.com",
            "q.com",
            "1",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "back",
            "visit",
            "forward"
        ],
        "args": [
            "m.com",
            "n.com",
            "1",
            "o.com",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "visit",
            "back",
            "visit"
        ],
        "args": [
            "1.com",
            "2.com",
            "3.com",
            "5",
            "4.com"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "back",
            "back",
            "forward",
            "forward"
        ],
        "args": [
            "s.com",
            "t.com",
            "1",
            "1",
            "1",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "visit",
            "forward",
            "back"
        ],
        "args": [
            "u.com",
            "v.com",
            "w.com",
            "10",
            "1"
        ]
    },
    {
        "ops": [
            "home",
            "visit",
            "back",
            "forward",
            "back"
        ],
        "args": [
            "i.com",
            "j.com",
            "2",
            "1",
            "1"
        ]
    }
]
print(json.dumps(tests))
