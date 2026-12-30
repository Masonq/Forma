"""Чтение и запись карт Доты (.vmap, DMX binary 9)."""
import struct, uuid
FMT={2:'i',3:'f',4:'B',7:'i',8:'4B',9:'2f',10:'3f',11:'4f',12:'3f',13:'4f',14:'16f',15:'Q',16:'B'}
class El:
    __slots__=('type','name','id','a')
    def __init__(s,type,name='',id=None): s.type=type;s.name=name;s.id=id or uuid.uuid4().bytes;s.a={}
    def get(s,k,d=None): return s.a[k][1] if k in s.a else d
    def set(s,k,v,t=None): s.a[k]=(t if t is not None else s.a[k][0],v)
class Ext:
    def __init__(s,g): s.g=g
class R:
    def __init__(s,b,p): s.b=b;s.p=p
    def u(s,f):
        f='<'+f; v=struct.unpack_from(f,s.b,s.p); s.p+=struct.calcsize(f); return v[0] if len(v)==1 else v
    def z(s):
        e=s.b.index(b'\0',s.p); v=s.b[s.p:e]; s.p=e+1; return v.decode('utf-8','surrogateescape')
def _val(r,t,els,strs,inarr=False):
    if t==1:
        i=r.u('i')
        if i==-1: return None
        if i==-2: return Ext(r.z())
        return els[i]
    if t==5: return r.z() if inarr or strs is None else strs[r.u('i')]
    if t==6:
        n=r.u('i'); v=r.b[r.p:r.p+n]; r.p+=n; return v
    return r.u(FMT[t])
def _attr(r,els,strs):
    t=r.u('B')
    if t>32:
        n=r.u('i'); return t,[_val(r,t-32,els,strs,True) for _ in range(n)]
    return t,_val(r,t,els,strs)
def load(path):
    b=open(path,'rb').read(); e=b.index(b'\0'); head=b[:e+1]; r=R(b,e+1)
    pre=[]
    for _ in range(r.u('i')):
        d={}
        for _ in range(r.u('i')): k=r.z(); d[k]=_attr(r,[],None)
        pre.append(d)
    strs=[r.z() for _ in range(r.u('i'))]
    els=[]
    for _ in range(r.u('i')):
        t=strs[r.u('i')]; n=strs[r.u('i')]; g=r.b[r.p:r.p+16]; r.p+=16; els.append(El(t,n,g))
    for x in els:
        for _ in range(r.u('i')): k=strs[r.u('i')]; x.a[k]=_attr(r,els,strs)
    assert r.p==len(b),(r.p,len(b))
    return head,pre,els
def save(path,head,pre,root):
    order=[];ix={}
    st=[root]
    while st:
        x=st.pop()
        if id(x) in ix: continue
        ix[id(x)]=len(order); order.append(x); kids=[]
        for t,v in x.a.values():
            if t==1 and isinstance(v,El): kids.append(v)
            elif t==33: kids+= [y for y in v if isinstance(y,El)]
        st+=reversed(kids)
    S={}
    def s(v): return S.setdefault(v,len(S))
    def z(v): return v.encode('utf-8','surrogateescape')+b'\0'
    def val(t,v,arr,inl):
        if t==1:
            if v is None: return struct.pack('<i',-1)
            if isinstance(v,Ext): return struct.pack('<i',-2)+z(v.g)
            return struct.pack('<i',ix[id(v)])
        if t==5: return z(v) if arr or inl else struct.pack('<i',s(v))
        if t==6: return struct.pack('<i',len(v))+v
        return struct.pack('<'+FMT[t],*(v if isinstance(v,tuple) else (v,)))
    def attr(t,v,inl=False):
        if t>32: return struct.pack('<Bi',t,len(v))+b''.join(val(t-32,y,True,inl) for y in v)
        return struct.pack('<B',t)+val(t,v,False,inl)
    p=struct.pack('<i',len(pre))
    for d in pre: p+=struct.pack('<i',len(d))+b''.join(z(k)+attr(*tv,inl=True) for k,tv in d.items())
    eh=b''.join(struct.pack('<ii',s(x.type),s(x.name))+x.id for x in order)
    body=[]
    for x in order:
        body.append(struct.pack('<i',len(x.a)))
        for k,(t,v) in x.a.items(): body.append(struct.pack('<i',s(k))+attr(t,v))
    open(path,'wb').write(head+p+struct.pack('<i',len(S))+b''.join(z(k) for k in S)+struct.pack('<i',len(order))+eh+b''.join(body))
