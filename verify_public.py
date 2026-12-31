"""Standalone verifier intentionally suitable for public repo. No private paths."""
import hashlib,json,subprocess
from pathlib import Path
def sha(p):
    with p.open("rb") as s:return hashlib.file_digest(s,"sha256").hexdigest().upper()
def verify(root):
    m=json.loads((root/"PUBLIC_MANIFEST.json").read_text(encoding="utf-8-sig"))
    expected=set(m)|{"PUBLIC_MANIFEST.json"}
    actual={n.decode() for n in subprocess.check_output(["git","ls-files","-z"],cwd=root).split(b"\0") if n}
    if actual!=expected:raise RuntimeError("Unexpected tracked path")
    for n,h in m.items():
        p=(root/n).resolve()
        if root.resolve() not in p.parents or (root/n).is_symlink() or not p.is_file() or sha(p)!=h.upper():raise RuntimeError("Manifest mismatch: "+n)
    print("PASS: public manifest matches tracked bytes")
if __name__=="__main__":verify(Path.cwd())
