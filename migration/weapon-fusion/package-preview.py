"""Build a standalone experimental web ZIP from a checked-out fusion preview."""
import hashlib, json, re, zipfile
from pathlib import Path
root = Path(__file__).resolve().parents[2]
web = root / "web"
sw = (web / "sw.js").read_text(encoding="utf-8")
files = json.loads(re.search(r"const FILES=(\[.*\]);", sw).group(1))
hashes = json.loads(re.search(r"const HASHES=(\{.*\});", sw).group(1))
assert set(files) == set(hashes), "Offline manifest mismatch"
for name in files:
    p = web / name
    assert p.is_file(), f"Missing {name}"
    assert hashlib.sha256(p.read_bytes()).hexdigest() == hashes[name], f"Hash mismatch: {name}"
out = root / "Formations-v0.15.513-fusion-preview.zip"
with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for name in sorted(set(files) | {"sw.js"}):
        z.write(web / name, name)
with zipfile.ZipFile(out) as z:
    assert z.testzip() is None and "index.html" in z.namelist()
    for name, digest in hashes.items():
        assert hashlib.sha256(z.read(name)).hexdigest() == digest
digest = hashlib.sha256(out.read_bytes()).hexdigest()
out.with_suffix(".zip.sha256").write_text(f"{digest}  {out.name}\n", encoding="utf-8")
print(f"{out.name}: {len(files)} offline assets verified, SHA256 {digest}")
