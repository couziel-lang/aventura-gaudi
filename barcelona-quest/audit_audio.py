#!/usr/bin/env python3
"""Audit the local Barcelona Quest MP3s (requires ffprobe and ffmpeg).
Run: python3 barcelona-quest/audit_audio.py
No network, voice generation or paid services are used.
"""
import hashlib
import json
import math
from pathlib import Path
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
CATALOG = re.search(r"const BQ_AUDIO_DURATIONS=(\{[^;]+\});",
                    (ROOT / "es" / "index.html").read_text(encoding="utf-8"))
if not CATALOG:
    sys.exit("Audio duration catalog not found")
expected = json.loads(CATALOG.group(1))
files = {p.name: p for p in (ROOT / "audio").glob("*.mp3")}
errors = []
for name in sorted(expected.keys() - files.keys()):
    errors.append(f"Missing: {name}")
for name in sorted(files.keys() - expected.keys()):
    errors.append(f"Unexpected: {name}")

hashes = {}
total = 0.0
short = []
valid = 0
for name in sorted(expected.keys() & files.keys()):
    path = files[name]
    try:
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest in hashes:
            errors.append(f"Exact duplicate: {name} and {hashes[digest]}")
        hashes[digest] = name
        probe = subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "a:0",
             "-show_entries", "format=duration:stream=codec_name", "-of", "json", str(path)],
            capture_output=True, check=True, text=True)
        meta = json.loads(probe.stdout)
        seconds = float(meta["format"]["duration"])
        if not math.isfinite(seconds) or seconds <= 0 or meta["streams"][0]["codec_name"] != "mp3":
            raise ValueError("Invalid MP3 stream or duration")
        subprocess.run(["ffmpeg", "-v", "error", "-xerror", "-i", str(path),
                        "-f", "null", "-"], capture_output=True, check=True)
        if math.floor(seconds + 0.5) != expected[name]:
            errors.append(f"Duration metadata differs: {name} ({seconds:.2f} s)")
        if seconds < 30:
            short.append(name)
        total += seconds
        valid += 1
        print(f"{name}: {seconds:.2f} s")
    except (OSError, ValueError, KeyError, IndexError, subprocess.CalledProcessError) as exc:
        errors.append(f"Invalid audio: {name}: {exc}")

print(f"Decoded: {valid}/{len(expected)}; total: {total / 60:.2f} min")
print(f"Editorial review: {len(short)} tracks under 30 seconds (not a decoding error)")
for error in errors:
    print(error, file=sys.stderr)
sys.exit(1 if errors else 0)

