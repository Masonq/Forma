"""plays full duels through the real server: python3 tests/server.py ws://127.0.0.1:8160/api/ws"""
import asyncio, json, sys, uuid, random, time, websockets
sys.path.insert(0,'server')
from engine import CARDS
async def main(url):
    g=str(uuid.uuid4())
    async with websockets.connect(url,max_size=None) as w:
        await w.send(json.dumps(dict(t='hello',guest=g))); print(await w.recv())
        await w.send(json.dumps(dict(t='start',deck='night'))); big=0; n=0; re=False; cheat=0
        while True:
            raw=await asyncio.wait_for(w.recv(),60); big=max(big,len(raw)); m=json.loads(raw)
            if m['t']=='illegal': cheat+=1; continue
            if m['t']!='state': continue
            v=m['v']; assert 'cards' not in v['opp'] and all('uid' not in e for e in m['ev'] if e['t']=='draw' and not e['mine'])
            if v['over']: print('over won',v['won'],'turns',v['n'],'biggest msg',big,'illegal rejected',cheat); break
            if not v['mine']: continue
            n+=1
            if n==2 and not re:   # illegal move must be refused and the state kept
                re=True; await w.send(json.dumps(dict(t='play',uid=99999,lane=0))); continue
            ok=[c for c in v['me']['cards'] if c['cost']<=v['me']['mana'] and CARDS[c['id']]['type']=='unit']
            free=[i for i,u in enumerate(v['me']['board']) if not u]
            if ok and free: await w.send(json.dumps(dict(t='play',uid=max(ok,key=lambda c:c['cost'])['uid'],lane=random.choice(free))))
            else: await w.send(json.dumps(dict(t='pass')))
        await w.send(json.dumps(dict(t='hello',guest=g))); print(await w.recv())
asyncio.run(main(sys.argv[1]))
