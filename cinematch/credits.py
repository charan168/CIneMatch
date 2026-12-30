"""Adapt Alan Vourch's TMDB daily credits into small per-ID files (Apache 2.0)."""
import csv,gzip,io,json,sys,zipfile
from pathlib import Path
from collections import defaultdict

out=Path('site/library')
csv.field_size_limit(10000000)
ids=set()
for file in out.glob('d[0-9]*.gz'):
    ids.update(r[0] for r in json.load(gzip.open(file)))
buckets=defaultdict(list)
with zipfile.ZipFile(sys.argv[1]) as archive:
    rows=io.TextIOWrapper(archive.open('TMDB_all_movies.csv'),encoding='utf-8-sig',newline='')
    for r in csv.DictReader(rows):
        if not r['id'].isdigit():continue
        mid=int(r['id'])
        if mid not in ids or not (r['cast'] or r['director']):continue
        cast=r['cast'].split(', ')[:8] if r['cast'] else []
        director=r['director'][:200]
        buckets[mid%1024].append([mid,cast,director,r['certification_us'][:10]])
for key,rows in buckets.items():
    data=json.dumps(rows,ensure_ascii=False,separators=(',',':')).encode()
    (out/f'c{key}.gz').write_bytes(gzip.compress(data,compresslevel=3))
print('Added credits for',sum(map(len,buckets.values())),'films')
