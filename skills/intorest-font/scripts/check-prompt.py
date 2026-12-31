"""Check UTF-8 prompt length, immutable-copy rule and contiguous visual intervals."""
import argparse, re
from pathlib import Path
from decimal import Decimal
p=argparse.ArgumentParser()
p.add_argument('file',type=Path)
p.add_argument('--min',type=int,default=6000)
p.add_argument('--max',type=int,default=6500)
args=p.parse_args()
text=args.file.read_bytes().decode('utf-8')
duration=re.match(r'^(\d+\.\d{3}) seconds\.\r?\n',text)
errors=[]
if not duration: errors.append('first line')
if not args.min<=len(text)<=min(args.max,7000): errors.append('character count')
if 'Treat every text string inside quotation marks as an immutable graphic asset. Render it exactly as provided, preserving every Hangul character, spacing, punctuation, capitalization, numeral, and English spelling.' not in text: errors.append('text fidelity')
marks=re.findall(r'^(?:SHOT \d+\s*[—:-]\s*)?(\d+\.\d{3})s\s*[–—-]\s*(\d+\.\d{3})s',text,re.M)
last=Decimal(0)
for start,end in marks:
 if Decimal(start)!=last or Decimal(end)<=last: errors.append('interval '+start)
 last=Decimal(end)
if not marks or (duration and last!=Decimal(duration[1])): errors.append('timeline end')
print(len(text),'characters,',len(marks),'intervals',errors)
raise SystemExit(bool(errors))
