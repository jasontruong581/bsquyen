import sys, re, zipfile, json, os
base = sys.argv[1]; out = sys.argv[2]
rows = {}
for line in open(os.path.join(base,'isa_element_parts.txt'), encoding='utf-8').read().splitlines()[1:]:
    p = line.split('\t')
    rows.setdefault(p[1], []).append(p[2])
single = {n: f[0] for n, f in rows.items() if len(set(f)) == 1}
ordn = ['first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth']
want = {}
want['C1 atlas'] = single['atlas']; want['C2 axis'] = single['axis']
for i,n in enumerate(ordn[2:7]): want['C%d'%(i+3)] = single[n+' cervical vertebra']
for i,n in enumerate(ordn): want['T%d'%(i+1)] = single[n+' thoracic vertebra']
for i,n in enumerate(ordn[:5]): want['L%d'%(i+1)] = single[n+' lumbar vertebra']
want['sacrum'] = single['sacrum']
for k in ('spinal cord','skin','diaphragm','right trapezius','left trapezius','right rhomboid major','right levator scapulae'):
    if k in single: want[k]=single[k]
    else: print('MISSING single', k, rows.get(k,[])[:3])
for nm in ['disk of axis','disk of third cervical vertebra','disk of fourth cervical vertebra','disk of fifth cervical vertebra','disk of sixth cervical vertebra','disk of seventh cervical vertebra','disk of first thoracic vertebra']:
    pass
for k,v in single.items():
    if k.startswith('intervertebral disk of') or k.startswith('intervertebral symphysis'): want['disc: '+k]=v
for k,v in single.items():
    if re.match(r'^(right|left) (first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) rib$',k): want['rib: '+k]=v
    if re.match(r'^(right|left) (iliocostalis (cervicis|thoracis|lumborum)|longissimus (capitis|cervicis|thoracis)|spinalis thoracis|semispinalis (capitis|cervicis|thoracis)|serratus posterior (inferior|superior)|trapezius|rhomboid (major|minor)|levator scapulae|psoas major|interspinalis thoracis|external oblique|serratus anterior)$',k): want['muscle: '+k]=v
    if k in ('sternum','body of sternum','manubrium of sternum','xiphoid process','right scapula','left scapula','right hip bone','left hip bone','skull','coccyx','mandible','right clavicle','left clavicle'): want['bone: '+k]=v
print(len(want))
zips = []
for zn in ('isa_BP3D_4.0_obj_99.zip',):
    z = zipfile.ZipFile(os.path.join(base, zn)); zips.append({os.path.basename(i.filename)[:-4]: i for i in z.infolist() if i.filename.endswith('.obj')}, ) ; 
z = zipfile.ZipFile(os.path.join(base,'isa_BP3D_4.0_obj_99.zip'))
idx = {os.path.basename(i.filename)[:-4]: i for i in z.infolist() if i.filename.endswith('.obj')}
manifest = {}
for name, f in want.items():
    if f not in idx: print('not in zip', name, f); continue
    data = z.read(idx[f]).decode('latin-1')
    nv = sum(1 for l in data.splitlines() if l.startswith('v '))
    nf = sum(1 for l in data.splitlines() if l.startswith('f '))
    open(os.path.join(out, f+'.obj'),'w',newline='').write(data)
    manifest[name] = {'file': f, 'verts': nv, 'faces': nf, 'bytes': idx[f].file_size}
json.dump(manifest, open(os.path.join(out,'manifest.json'),'w'), indent=1)
for n,m in manifest.items(): print(n, m['file'], m['verts'], m['faces'])
