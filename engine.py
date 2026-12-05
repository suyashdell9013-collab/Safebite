"""Terminal version of the Meal Safety Advisor (same knowledge base and rules as the web app).
Run:  python engine.py peanut shellfish          (add --severe for severe allergy mode)
"""
import sys

import json, os
_k = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "kb.json"), encoding="utf-8"))
DISHES = _k["dishes"]; MAY = _k["may"]
DERIVED = [tuple(x) for x in _k["derived"]]; ISA = [tuple(x) for x in _k["isa"]]; CROSS = [tuple(x) for x in _k["cross"]]

def infer(allergies, severe):
    """Forward chaining. Returns {fact: (rule, premises)} so every fact has a proof."""
    F = {}
    def add(f, rule, prem=()):
        if f not in F:
            F[f] = (rule, tuple(prem)); return True
        return False
    for d, ings in DISHES.items():
        for i in ings: add(("has", d, i), "given")
    for d, al in MAY.items():
        for a in al: add(("may_contain", d, a), "given")
    for x in DERIVED: add(("derived",)+x, "given")
    for x in ISA: add(("is_a",)+x, "given")
    for x in CROSS: add(("cross",)+x, "given")
    for a in allergies: add(("allergic", a), "given")
    if severe: add(("severe", "on"), "given")
    changed = True
    while changed:
        changed = False
        snap = list(F)
        for f in snap:                                   # R1 contains(D,A) :- has(D,I), derived(I,A)
            if f[0] == "has":
                for g in snap:
                    if g[0] == "derived" and g[1] == f[2]:
                        changed |= add(("contains", f[1], g[2]), "R1", (f, g))
        for f in list(F):                                # R2 contains(D,P) :- contains(D,C), is_a(C,P)
            if f[0] == "contains":
                for g in list(F):
                    if g[0] == "is_a" and g[1] == f[2]:
                        changed |= add(("contains", f[1], g[2]), "R2", (f, g))
        for al in [f for f in list(F) if f[0] == "allergic"]:
            a = al[1]
            for f in list(F):
                if f[0] == "contains" and f[2] == a:     # R3 unsafe
                    changed |= add(("unsafe", f[1], a), "R3", (al, f))
                if f[0] == "may_contain" and f[2] == a:  # R5 caution (traces)
                    changed |= add(("caution", f[1], a), "R5", (al, f))
            for c in [f for f in list(F) if f[0] == "cross" and f[1] == a]:
                for f in list(F):
                    if f[0] == "contains" and f[2] == c[2]:  # R4 caution (cross-reaction)
                        changed |= add(("caution", f[1], a), "R4", (al, c, f))
        if ("severe", "on") in F:                        # R6 caution -> unsafe
            for f in list(F):
                if f[0] == "caution":
                    changed |= add(("unsafe", f[1], f[2]), "R6", (f, ("severe", "on")))
    return F

def proof(F, f, depth=0):
    rule, prem = F[f]
    print("  " * depth + f"{f[0]}({', '.join(f[1:])})  [{rule}]")
    for p in prem: proof(F, p, depth + 1)

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    F = infer(args, "--severe" in sys.argv)
    for d in DISHES:
        un = [f for f in F if f[0] == "unsafe" and f[1] == d]
        ca = [f for f in F if f[0] == "caution" and f[1] == d and ("unsafe",)+f[1:] not in F]
        print(f"\n{d}: {'UNSAFE' if un else 'CAUTION' if ca else 'SAFE'}")
        for f in un + ca: proof(F, f, 1)
