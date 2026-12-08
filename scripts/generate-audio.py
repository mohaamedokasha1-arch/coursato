#!/usr/bin/env python3
"""Generate mp3 audio for COURSENO phrases plus public/audio/manifest.json.

Texts are collected from the curriculum data files, deduplicated, spoken with a
local Piper voice and encoded to mp3 with ffmpeg. Files are named by a short hash
of the text, so the client can look a phrase up without a build step.
"""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, 'public', 'audio')
MANIFEST = os.path.join(OUT_DIR, 'manifest.json')
DEFAULT_MODEL = os.environ.get('PIPER_MODEL', '/tmp/piper-voices/en_US-amy-medium.onnx')

def read(path):
    with open(os.path.join(ROOT, 'data', path), encoding='utf-8') as fh:
        return fh.read()

def unescape(s):
    return s.replace("\\'", "'").replace('\\"', '"').strip()

def collect():
    groups = {}
    listening = read('listening.ts')
    groups['listening'] = [unescape(m.group(1)) for m in re.finditer(r"text: '((?:[^'\\]|\\.)*)'", listening)]
    conv = read('conversations.ts')
    groups['conversation'] = [unescape(m.group(1)) for m in re.finditer(r"line: '((?:[^'\\]|\\.)*)'", conv)]
    kids = read('vocabulary-kids.ts')
    kids_words = []
    for m in re.finditer(r"^\s*\['((?:[^'\\]|\\.)*)',\s*'(?:[^'\\]|\\.)*',\s*'[^']*',\s*'[^']*',\s*'((?:[^'\\]|\\.)*)'", kids, re.M):
        kids_words.append(unescape(m.group(1)))
        if m.group(2):
            kids_words.append(unescape(m.group(2)))
    groups['kids'] = kids_words
    vocab = read('vocabulary-core.ts')
    words = []
    for m in re.finditer(r"^\s*\['(?:[^'\\]|\\.)*',\s*'((?:[^'\\]|\\.)*)',\s*'(?:[^'\\]|\\.)*',\s*'[^']*',\s*'[^']*',\s*'[^']*',\s*'((?:[^'\\]|\\.)*)'", vocab, re.M):
        words.append(unescape(m.group(1)))
        if m.group(2):
            words.append(unescape(m.group(2)))
    groups['vocab'] = words
    return groups

def sha(text):
    return hashlib.sha1(text.strip().lower().encode('utf-8')).hexdigest()[:12]

def synth(text, model, wav_path):
    proc = subprocess.run(
        [sys.executable, '-m', 'piper', '--model', model, '--output_file', wav_path],
        input=text.encode('utf-8'), capture_output=True,
    )
    if proc.returncode != 0:
        raise RuntimeError('piper failed: %s' % proc.stderr.decode('utf-8', 'ignore')[:300])

def encode(wav_path, mp3_path):
    subprocess.run(
        ['ffmpeg', '-y', '-loglevel', 'error', '-i', wav_path, '-codec:a', 'libmp3lame',
         '-b:a', '24k', '-ar', '16000', '-ac', '1', mp3_path],
        check=True,
    )

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--limit', type=int, default=0)
    ap.add_argument('--group', default='listening,conversation,kids,vocab')
    ap.add_argument('--model', default=DEFAULT_MODEL)
    args = ap.parse_args()

    wanted = [g.strip() for g in args.group.split(',') if g.strip()]
    groups = collect()
    known = {}
    os.makedirs(OUT_DIR, exist_ok=True)
    made = skipped = 0
    with tempfile.TemporaryDirectory() as tmp:
        for group in wanted:
            for text in groups.get(group, []):
                clean = text.strip()
                if not clean or len(clean) > 220:
                    continue
                key = sha(clean)
                target = os.path.join(OUT_DIR, key + '.mp3')
                known[key] = clean
                if os.path.exists(target):
                    skipped += 1
                    continue
                if args.limit and made >= args.limit:
                    continue
                wav = os.path.join(tmp, key + '.wav')
                synth(clean, args.model, wav)
                encode(wav, target)
                made += 1
                print('made', group, key, clean[:60])
    manifest = {}
    for name in os.listdir(OUT_DIR):
        if name.endswith('.mp3'):
            key = name[:-4]
            manifest[key] = known.get(key, '')
    with open(MANIFEST, 'w', encoding='utf-8') as fh:
        json.dump(manifest, fh, ensure_ascii=False, indent=0, sort_keys=True)
    print('generated %d clips, %d already present, manifest entries %d' % (made, skipped, len(manifest)))

if __name__ == '__main__':
    main()
