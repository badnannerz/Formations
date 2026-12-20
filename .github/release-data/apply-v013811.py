import hashlib,lzma,struct,sys
from pathlib import Path
def blob(b):
    return hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).digest()
def apply_delta(old,delta):
    pos=0
    def varint():
        nonlocal pos
        v=shift=0
        while True:
            c=delta[pos];pos+=1;v|=(c&127)<<shift
            if not c&128:return v
            shift+=7
    assert varint()==len(old)
    size=varint();result=bytearray()
    while pos<len(delta):
        op=delta[pos];pos+=1
        if op&128:
            off=n=0
            for i in range(4):
                if op&(1<<i):off|=delta[pos]<<(8*i);pos+=1
            for i in range(3):
                if op&(1<<(4+i)):n|=delta[pos]<<(8*i);pos+=1
            n=n or 65536
            assert off+n<=len(old)
            result.extend(old[off:off+n])
        else:
            assert op and pos+op<=len(delta)
            result.extend(delta[pos:pos+op]);pos+=op
    assert len(result)==size
    return bytes(result)
root=Path('.');files=[]
expected=['9ff96f9da492da169d03864a3c9bfaba40338f51d10a14d7f85d432258348cfe','9c9177bbb28799e549923f3eebae12b4c6e40dc3ba70bd6ab715c11dc0365d34','04e9cd6dcb418346c1b0c89b8f098b3dbab8793bcc42cc7288667c3db1c63fbf']
for i,h in enumerate(expected):
    packed=Path(f'.github/release-data/v013811-{i}.xz').read_bytes()
    assert hashlib.sha256(packed).hexdigest()==h
    raw=lzma.decompress(packed);pos=0
    while pos<len(raw):
        end=raw.index(0,pos);name=raw[pos:end].decode();pos=end+1
        oldsha,newsha=raw[pos:pos+20],raw[pos+20:pos+40];pos+=40
        literal=raw[pos];length=struct.unpack_from('>I',raw,pos+1)[0];pos+=5
        delta=raw[pos:pos+length];pos+=length
        p=root/name
        assert name.startswith('web/') and '..' not in Path(name).parts and not p.is_symlink()
        if p.exists():
            old=p.read_bytes();assert blob(old)==oldsha,name
        else:
            assert oldsha==bytes(20),name;old=b''
        new=delta if literal else apply_delta(old,delta)
        assert blob(new)==newsha,name
        files.append((p,new))
assert len(files)==19 and len({p for p,_ in files})==19
for p,data in files:
    p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data)
print('Applied and checked 19 exact web file changes')
