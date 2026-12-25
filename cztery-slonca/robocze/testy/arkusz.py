# python3 -I arkusz.py wynik.png kolumny szerokość plik... : skleja zrzuty w jeden obrazek z podpisami
import sys
from PIL import Image,ImageDraw
o,n,k=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);A=sys.argv[4:]
I=[Image.open(a).convert('RGB') for a in A];H=[int(k*i.height/i.width) for i in I]
rows=[max(H[r:r+n]) for r in range(0,len(I),n)];O=Image.new('RGB',(n*(k+8),sum(h+20 for h in rows)),'#444');d=ImageDraw.Draw(O);y=0
for r,h in enumerate(rows):
    for c in range(n):
        q=r*n+c
        if q<len(I):O.paste(I[q].resize((k,H[q]),Image.LANCZOS),(c*(k+8),y+16));d.text((c*(k+8)+4,y+2),A[q].split('/')[-1],fill='#fff')
    y+=h+20
O.save(o);print(O.size)
