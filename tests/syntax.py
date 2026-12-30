"""Проверяет сборку для игры настоящим LuaJIT: Дота работает на нём, а тесты на Lua 5.1."""
import glob, sys
from lupa.luajit21 import LuaRuntime
L = LuaRuntime(); load = L.eval("function(s, n) local f, e = loadstring(s, n); return e end"); bad = 0
for f in glob.glob('game/scripts/vscripts/**/*.lua', recursive=True):
    e = load(open(f, encoding='utf-8').read(), f)
    if e: bad += 1; print(e)
print('luajit: ошибок', bad); sys.exit(bad)
