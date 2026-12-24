import sys, os, random, collections, statistics as st, time
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'server'))
from engine import *
N=int(sys.argv[1]) if len(sys.argv)>1 else 40
win=collections.Counter(); games=collections.Counter(); first=0; T=[]; total=0; syn=collections.Counter(); buf=collections.Counter(); ply=collections.Counter(); wn=collections.Counter(); passes=0
ks=list(DECKS); t0=time.time(); seed=1
for a in ks:
  for b in ks:
    for g in range(N):
      seed+=1; f=g%2; d=Duel.new([DECKS[a]['list'],DECKS[b]['list']],['A','B'],seed*7919,f)
      seen=[set(),set()]
      while not d.over():
        assert d.s['n']<200
        i=d.s['active']; m=bot_move(d,i)
        if m: seen[i].add(next(h['id'] for h in d.P(i)['hand'] if h['uid']==m[0]))
        else: passes+=1
        d.ev=[]; d.act(i,*(m or (None,None)))
        for e in d.ev:
          if e['t']=='syn': syn[e['k']]+=1
          if e['t']=='buff': buf[e['k']]+=1
        for q in (0,1):
          p=d.P(q); assert 0<=p['hp']<=HP and 0<=p['mana']<=10 and len(p['hand'])<=7 and len(p['syn'])<=2
          for u in p['board']: assert not u or d.maxhp(q,u)-u['dmg']>0,(u,)
          # 40 cards never appear or vanish
          assert len(p['deck'])+len(p['hand'])+len(p['discard'])+sum(bool(u) for u in p['board'])+bool(p['art'])==40
      w=d.s['winner']; total+=1; T.append(d.s['n']); first+=w==f
      for q in (0,1):
        for c in seen[q]: ply[c]+=1; wn[c]+=q==w
      if a!=b: games[a]+=1; games[b]+=1; win[(a,b)[w]]+=1
print('games',total,'sec',round(time.time()-t0,1)); print('first player wins %.0f%%'%(100*first/total))
print('turns (both) median',st.median(T),'p10',sorted(T)[len(T)//10],'p90',sorted(T)[len(T)*9//10],'max',max(T),'pass/game',round(passes/total,2))
print({k:'%.0f%%'%(100*win[k]/games[k]) for k in ks}); print('syn/game',{k:round(v/total,2) for k,v in syn.items()}); print('buff/game',round(sum(buf.values())/total,2),dict(buf))
for c in sorted(CARDS,key=lambda c:-wn[c]/max(1,ply[c])): print('%-20s %d played %4d win %.0f%%'%(c,CARDS[c]['cost'],ply[c],100*wn[c]/max(1,ply[c])),end=' | ' )
