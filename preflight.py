"""Huanguang / Misakago LangCore NB3 v3 comparison. See README for credits.
Run with Python 3.10+ and Pillow. Optionally pass a Cubism export directory.
"""
import json
import sys
from pathlib import Path
from PIL import Image

def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))

def require(ok, message):
    if not ok:
        raise ValueError(message)

def asset(base, name):
    path = (base / name).resolve()
    require(path.is_relative_to(base.resolve()) and path.is_file(), name)
    return path

def inspect_pack(root, character):
    entry = next(c for c in read(root/'langcore.json')['characters'] if c['id']==character)
    pack = asset(root, entry['pack'])
    rig = read(asset(pack.parent, read(pack)['rig']))
    parts = rig['parts']
    ids = {p['id'] for p in parts}
    require(len(ids)==len(parts) and 100<=len(parts)<=128, 'Unexpected part count or duplicate ID')
    require(len({p['zIndex'] for p in parts})==len(parts), 'Ambiguous draw order')
    by_id = {p['id']:p for p in parts}
    require(by_id['headphones']['visible'] is False, 'Keep headset hidden pending user review')
    require(rig['headPivot'][0] == rig['neckPivot'][0], 'Head and neck centerlines differ')
    axis = rig['neckPivot'][0]
    require(axis==rig['canvasWidth']/2==500 and rig['canvasHeight']==1530,'Canvas center')
    hp=by_id['headphones']
    require(hp['group']=='accessory' and hp.get('attach')=='head' and hp['grip']['part']=='face_base','Head mount')
    require(hp['pivot'][0]==hp['grip']['at'][0]==axis,'Headset center')
    front=[p for p in parts if p['id'].startswith('hair_bangs') and not p['id'].endswith('_fine26')]
    require([int(p['name'][:2]) for p in front]==[1,2,9,3,5,7,4,6,8],'Forelock order')
    require(front[0]['physicsScale']==0 and all(p['grip']['part']=='hair_bangs' and p['physicsScale']>0 for p in front[1:]),'Root bindings')
    for name in ('hair_side_', 'hair_back_'):
        row=[p for p in parts if p['id'].startswith(name)]
        require(len(row)==17 and len([p for p in row if p['physicsScale']>0])==16 and
                all(p['grip']['part']=='hair_bangs' for p in row), name+' incomplete')
    require({p['id'] for p in parts if p['id'].startswith('body_') and not p['id'].startswith('body_base_')}==
            {'body_inner','body_torso','body_chest_R','body_chest_L','body_chest_R_skin','body_chest_L_skin','body_shirt','body_shorts'},'Torso separation')
    for side in ('R','L'):
        jacket=max(p['zIndex'] for p in parts if p['id'].startswith('jacket_torso_'))
        upper=[p['zIndex'] for p in parts if p['id'].startswith('arm_'+side) and not p['id'].endswith('_base')]
        require(len(upper)==2 and jacket<min(upper) and max(upper)<by_id['sleeve_'+side]['zIndex'],side+' sleeve occlusion')
        panel=by_id['body_chest_'+side]
        require(panel['zIndex']<by_id['body_shirt']['zIndex'] and
                panel['pivot']==rig['bust']['left' if side=='L' else 'right'],side+' panel registration')
    for p in parts:
        if p['group']!='body' or '_R' not in p['id']: continue
        q=by_id[p['id'].replace('_R','_L')]
        for a,b in [(p['pivot'],q['pivot'])]+([(p['grip']['at'],q['grip']['at'])] if 'grip' in p else []):
            require(a[0]+b[0]==axis*2 and a[1]==b[1],p['id']+' unbalanced')
    require(rig['mouthCenter'][0] == axis, 'Mouth off the neck axis')
    for name in ('eye_R_sclera','eye_R_iris','eye_R_closed','eye_R_lashes_upper','eye_R_lashes_lower','brow_R','blush_R'):
        a, b = by_id[name], by_id[name.replace('_R','_L')]
        require(a['pivot'][1] == b['pivot'][1] and abs(sum(t['pivot'][0] for t in (a,b))/2-axis)<.001, name+' asymmetry')
        require(all(a['bounds'][k]==b['bounds'][k] for k in ('w','h')), name+' size mismatch')
    poses = rig['head9Axis']['parts']['face_base']
    require(set(poses) == {'center','up','down','left','right','upLeft','upRight','downLeft','downRight'},
            'Missing face pose')
    for pose in poses.values():
        require(len(pose['dx']) == len(pose['dy']) == 16, 'Invalid face grid')
    for group in ('head', 'face', 'hair'):
        grids = rig['head9Axis']['groups'][group]
        require(len({json.dumps(grids[key]) for key in poses}) == 9, group+' has duplicate poses')
        for key in poses:
            for channel in ('dx', 'dy'):
                d = grids[key][channel]
                require(len(d) == 16 and all(abs(v) <= 48 for v in d), group+' invalid control')
                require(key != 'center' or all(v == 0 for v in d), group+' neutral drift')
        for left,right in [('left','right'), ('upLeft','upRight'), ('downLeft','downRight')]:
            for channel,sign in [('dx', -1), ('dy', 1)]:
                require(all(abs(v-sign*grids[right][channel][i^3])<.0001
                            for i,v in enumerate(grids[left][channel])), group+' asymmetric '+left)
    camera = read(asset(root, 'plugins/camera.json'))
    require([m['id'] for m in camera['motions']]==['front'], 'Expected one camera control')
    follow = camera['motions'][0]
    require(follow['loop'], 'Front follow must loop')
    frames = follow['keyframes']
    locks = {'Param'+k for k in ('AngleZ','BodyAngleX','BodyAngleY','BodyAngleZ',
             'BodyPosX','BodyPosY','BodyPosZ','EyeBallDiffX','EyeBallDiffY','MouthX')}
    require(len(frames)>=2 and frames[0]['t']==0 and frames[-1]['t']>0, 'Camera loop duration')
    for frame in frames:
        require(frame['params']==dict.fromkeys(locks,0),'Unexpected locks or missing stabilization')
    for side in ('R','L'):
        eye = 'eye_'+side
        for key in ('_iris','_starry'):
            layer = by_id[eye+key]
            require(layer['pivot'] == rig['eye'+side+'Center'], eye+' pivot mismatch')
            require(layer['clipBy'] == eye+'_sclera', eye+' missing iris mask')
        cheek = by_id['blush_'+side]
        require(cheek['clipBy']=='face_base' and
                by_id['face_base']['zIndex'] < cheek['zIndex'] < by_id[eye+'_sclera']['zIndex'],
                'Cheeks must sit between skin and eyes')
    require(len([p for p in parts if p['visible'] and p['opacity']>0])>=100, 'Too few enabled parts')
    require(len({p['src'] for p in parts if p['visible']})>=100, 'Too few distinct layer textures')
    require(len([p for p in parts if p['id'].startswith('mouth_')])==10,'Missing mouth layers')
    for p in parts:
        if 'clipBy' in p:
            mask = by_id[p['clipBy']]
            require(mask['visible'] and mask['zIndex'] < p['zIndex'], 'Invalid mask '+p['id'])
    gaze = read(pack)['render']['eyeGaze']
    require(rig['head9Axis']['parallaxScale']==0, 'Extra head parallax')
    for direction, limit in [('X',2),('Y',1.25)]:
        values = {v for k,v in gaze.items() if k.endswith(direction)}
        require(len(values)==1 and 0<next(iter(values))<=limit,'Inconsistent gaze')
    require(read(pack)['id']==character and read(pack)['rig']=='rig.json','Unexpected model')
    require(rig['version']=='1.26.0','Patch version mismatch')
    links = {p['id']:p['grip']['part'] for p in parts if 'grip' in p}
    for p in parts:
        node = p['id']
        seen = set()
        while node in links:
            require(node not in seen, f'Cycle at {node}')
            seen.add(node)
            node = links[node]
            require(node in ids, f'Missing parent {node}')
        require(min(p['meshCols'],p['meshRows'])>0, p['id'])
        b = p['bounds']
        with Image.open(asset(pack.parent,p['src'])) as im:
            box = im.convert('RGBA').getchannel('A').getbbox()
            require(box and im.convert('RGBA').getchannel('A').getextrema()[1]>32, p['id'])
            for i,axis,size,limit in [(0,'x','w','canvasWidth'),(1,'y','h','canvasHeight')]:
                scale = b[size]/im.size[i]
                require(0 <= b[axis]+scale*box[i] < b[axis]+scale*box[i+2] <= rig[limit], p['id'])
    grid=read(asset(pack.parent,'xy-grid.json'))
    require(grid['canvas']==[rig['canvasWidth'],rig['canvasHeight']] and grid['axis']==500 and
            grid['floor']==1502 and grid['version']==rig['version'],'Coordinate frame')
    require(set(grid['parts'])==ids,'Missing X-Y grid')
    for p in parts:
        g=grid['parts'][p['id']]
        require(g['pivot']==p['pivot'] and g.get('grip')==p.get('grip') and
                g['z']==p['zIndex'] and g['group']==p['group'],p['id']+' stale grid')
        for key,size,n in [('x','w','meshCols'),('y','h','meshRows')]:
            v,b=g[key],p['bounds']
            require(len(v)>p[n] and all(a<z for a,z in zip(v,v[1:])) and abs(v[0]-b[key])<.001 and
                    abs(v[-1]-b[key]-b[size])<.001,'Invalid mesh coordinates '+p['id'])
    for side,sign in [('R',-1),('L',1)]:
        for name,joint in [('arm','shoulder'),('leg','thigh'),('shoe','ankle')]:
            span,y=grid['pairs'][joint]
            require(by_id[name+'_'+side]['pivot']==[500+sign*span,y],joint)
        bottom=0
        for p in parts:
            if p['id']!='shoe_'+side: continue
            with Image.open(pack.parent/p['src']) as tex:
                box=tex.convert('RGBA').getchannel('A').point(lambda a: 255 if a>=128 else 0).getbbox()
                if box: bottom=max(bottom,p['bounds']['y']+(box[3]-.5)*p['bounds']['h']/tex.height)
        require(abs(bottom-grid['floor'])<.01,side+' sole is off the floor')
    print(len(parts),'parts,',len(links),'grips,',len({p['src'] for p in parts}),'textures')

def inspect_export(root):
    models = list(root.rglob('*.model3.json'))
    require(models,'Missing Cubism .model3.json')
    for model in models:
        refs = read(model)['FileReferences']
        with asset(model.parent,refs['Moc']).open('rb') as f:
            require(f.read(4)==b'MOC3','Invalid moc3 header')
        require(refs['Textures'],'No textures')
        for tex in refs['Textures']:
            with Image.open(asset(model.parent,tex)) as im:
                im.load()
        require(refs.get('Physics'),'Physics missing for Huanguang')
        physics = read(asset(model.parent,refs['Physics']))
        require(physics.get('PhysicsSettings'),'Empty physics')
        for key in ('Pose','UserData','DisplayInfo'):
            if key in refs:
                read(asset(model.parent,refs[key]))
        for group in [refs.get('Expressions',[]),*refs.get('Motions',{}).values()]:
            for item in group:
                read(asset(model.parent,item['File']))
                if item.get('Sound'):
                    asset(model.parent,item['Sound'])
        print(model,'references checked. VTS playback still required.')

if __name__=='__main__':
    root = Path(__file__).resolve().parent
    entries=read(root/'langcore.json')['characters']
    require([c['id'] for c in entries]==['huanguang','huanguang-base'],'Dressed front must come first')
    folder=root/'characters/huanguang'
    preview=read(asset(root,entries[1]['pack']))
    require(preview['id']=='huanguang-base','Base pack')
    a=read(folder/'rig.json')
    b=read(asset(folder,preview['rig']))
    base={p['id'] for p in b['parts'] if p['visible']}
    require(len(base)==17 and len(a['parts'])==128,'Base or rig count')
    for p in b['parts']:
        if p['visible']:
            require(p['src']=='parts/segments/'+p['id']+'.png' and 'base' in p['id'] and
                    p['id']!='face_base' and not p.get('grip'),'Base depends on outfit')
        p['visible']=p['id'] not in base and p['id']!='headphones'
    require(a==b,'Preview should change only visibility')
    parts={p['id']:p for p in a['parts']}
    fine=[p for p in a['parts'] if p['id'].endswith('_fine26')]
    require(len(fine)==24 and parts['nose']['clipBy']=='face_base','Filaments and nose')
    for p in fine:
        parent=parts[p['id'][:-7]]
        require(p['grip']==parent['grip'] and p['pivot']==parent['pivot'] and
                p['physicsScale']>parent['physicsScale']>0 and p['src']!=parent['src'],p['id'])
    print('17 isolated base meshes, 24 paired filaments, dressed default')
    inspect_pack(root,'huanguang')
    if len(sys.argv)>1:
        inspect_export(Path(sys.argv[1]))
