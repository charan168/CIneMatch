"""Build compressed browser search shards from asaniczka's ODC-By TMDB export."""
import csv, io, json, re, sys, unicodedata, zipfile, gzip, heapq, time
from pathlib import Path
from collections import defaultdict,Counter

out=Path('site/library')
out.mkdir(parents=True,exist_ok=True)
titles=defaultdict(list)
details=defaultdict(list)
languages=defaultdict(list)
seen=set()
def norm(s):
    return ' '.join(re.findall(r'[^\W_]+',''.join(c for c in unicodedata.normalize('NFKD',s.lower()) if not unicodedata.category(c).startswith('M'))))
def bucket(word):
    return (ord(word[0])*31+(ord(word[1]) if len(word)>1 else 0))%1024
def line(row):
    return json.dumps(row,separators=(',',':'),ensure_ascii=False).encode()
def store(name,rows):
    (out/(name+'.gz')).write_bytes(gzip.compress(b'['+b','.join(rows)+b']',compresslevel=3))
csv.field_size_limit(10000000)
with zipfile.ZipFile(sys.argv[1]) as z:
    source=io.TextIOWrapper(z.open(next(n for n in z.namelist() if n.endswith('.csv'))),encoding='utf-8-sig',newline='')
    for r in csv.DictReader(source):
        if r['adult'].lower()!='false' or not r['title'] or not r['id'].isdigit():continue
        i=int(r['id'])
        if i in seen:continue
        seen.add(i)
        lang=r['original_language'] if re.fullmatch('[a-z]{2}',r['original_language']) else ''
        votes=int(float(r['vote_count'] or 0))
        poster=r['poster_path'] if re.fullmatch('/[a-zA-Z0-9._-]+',r['poster_path']) else ''
        orig=r['original_title'] if r['original_title']!=r['title'] else ''
        row=[i,r['title'],orig,r['release_date'][:4],round(float(r['vote_average'] or 0),1),votes,lang,poster,r['genres']]
        brief=line(row)
        words=norm(r['title']+' '+orig).split()
        for key in set(map(bucket,words)) or {0}:titles[key].append(brief)
        row.extend([int(float(r['runtime'] or 0)),r['keywords'][:500],r['overview'][:1400],r['backdrop_path'],r['imdb_id'],r['tagline']])
        details[i%2048].append(line(row))
        if lang and poster and votes and r['genres']:
            pool=languages[lang]
            entry=(votes,i,line(row[:11]))
            if len(pool)<500:heapq.heappush(pool,entry)
            elif votes>pool[0][0]:heapq.heapreplace(pool,entry)
for k,rows in titles.items():store('s'+str(k),rows)
for k,rows in details.items():store('d'+str(k),rows)
for k,rows in languages.items():store(k,[r[2] for r in rows])
info=dict(count=len(seen),languages=list(languages),keys=list(titles),version=int(time.time()))
(out/'info.json').write_bytes(line(info))
print('Indexed',len(seen),'titles',len(languages),'languages')
