import sys, zipfile, os, json
base, out = sys.argv[1], sys.argv[2]
ids = ['FJ1737','FJ1520','FJ1520M','FJ1521','FJ1521M']
rows=[l.split('\t') for l in open(os.path.join(base,'isa_element_parts.txt'),encoding='utf-8').read().splitlines()[1:]]
cc = sorted({r[2] for r in rows if r[1]=='costal cartilage'})
ids += cc
# transverse part of trapezius
ids += sorted({r[2] for r in rows if r[1] in ('transverse part of right trapezius','transverse part of left trapezius')})
z = zipfile.ZipFile(os.path.join(base,'isa_BP3D_4.0_obj_99.zip'))
idx = {os.path.basename(i.filename)[:-4]: i for i in z.infolist() if i.filename.endswith('.obj')}
m = json.load(open(os.path.join(out,'manifest.json')))
for f in ids:
    if f not in idx: print('no',f); continue
    data = z.read(idx[f]).decode('latin-1')
    lines = data.splitlines()
    open(os.path.join(out,f+'.obj'),'w',newline='').write(data)
    nm = [r[1] for r in rows if r[2]==f][:1]
    m['extra: '+(nm[0] if nm else f)+' '+f] = {'file':f,'verts':sum(l.startswith('v ') for l in lines),'faces':sum(l.startswith('f ') for l in lines),'bytes':idx[f].file_size}
json.dump(m, open(os.path.join(out,'manifest.json'),'w'), indent=1)
for k,v in m.items():
    if k.startswith('extra'): print(k, v['verts'], v['faces'])
