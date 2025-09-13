
import { getStore } from '@netlify/blobs';
const STORE = 'dstar-sales';
const KEY = 'listings.json';
export default async (req, context) => {
  if (req.method === 'OPTIONS') return new Response('', { status: 204, headers: cors() });
  const store = getStore(STORE);
  if (req.method === 'GET') {
    const text = await store.get(KEY, { type: 'text' });
    const data = text ? JSON.parse(text) : [];
    return json(data);
  }
  if (req.method === 'POST') {
    let body; try { body = await req.json(); } catch { return json({ error:'Invalid JSON' }, 400); }
    const item=(body.item||'').trim(), handle=(body.handle||'').trim();
    if(!item||!handle) return json({ error:'item and handle required' }, 400);
    const listing = {
      id: cryptoRandomId(), ts: Date.now(), item,
      category: body.category || 'Other',
      qty: body.qty ? Number(body.qty) : null,
      price: body.price ? Number(body.price) : null,
      currency: body.currency || 'aUEC',
      location: body.location || '',
      delivery: body.delivery || 'Meet',
      handle, notes: body.notes || ''
    };
    const text = await store.get(KEY, { type: 'text' });
    const arr = text ? JSON.parse(text) : [];
    arr.unshift(listing);
    await store.set(KEY, JSON.stringify(arr));
    return json(listing, 201);
  }
  return json({ error:'Method not allowed' }, 405);
};
function cors(){ return {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'GET, POST, OPTIONS, DELETE'}; }
function json(data, status=200){ return new Response(JSON.stringify(data), { status, headers: { 'Content-Type':'application/json', ...cors() } }); }
function cryptoRandomId(){ const r=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2); return 'id_'+r.slice(0,16); }
