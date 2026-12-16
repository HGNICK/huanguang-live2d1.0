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
    require(rig['version']=='1.21.0','Patch version mismatch')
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
    require(read(root/'langcore.json')['characters']==[{'id':'huanguang','pack':'characters/huanguang/pack.json'}],
            'Only the front rig should be selectable')
    inspect_pack(root,'huanguang')
    if len(sys.argv)>1:
        inspect_export(Path(sys.argv[1]))
