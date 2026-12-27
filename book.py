# Turn the chapter text files into story data.
import json
def load(f):
    scenes=[];v=None;s={};pop=None
    for line in open(f,encoding='utf-8'):
        line=line.strip()
        if not line: continue
        if line.startswith('## '): scenes.append({'title':line[3:],'p':[]})
        elif line[0]=='@': v=line[1:]
        elif line[0]=='!': s.update(json.loads(line[1:]))
        elif line[0]=='^': pop=line[1:].split('|',1)
        else:
            p={'t':line,'v':v}
            if s: p['s']=s
            if pop: p['pop']=pop
            scenes[-1]['p'].append(p);s={};pop=None
    return scenes
