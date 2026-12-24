import { prefs, TG } from './sys.js';
export const net = {
  ws: null, on: () => {}, tries: 0,
  connect() {
    clearTimeout(this.tm);
    const w = this.ws = new WebSocket((location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + '/api/ws');
    w.onopen = () => { this.tries = 0; w.send(JSON.stringify({ t: 'hello', init: TG()?.initData || '', guest: prefs.guest })); };
    w.onmessage = e => { if (w === this.ws) this.on(JSON.parse(e.data)); };
    w.onclose = () => { if (w !== this.ws) return; this.on({ t: 'down' }); this.tm = setTimeout(() => this.connect(), Math.min(6000, 600 * 2 ** this.tries++)); };
  },
  send(m) { if (this.ws?.readyState === 1) { this.ws.send(JSON.stringify(m)); return true; } return false; },
};
setInterval(() => net.send({ t: 'ping' }), 20000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && net.ws && net.ws.readyState > 1) net.connect(); });
