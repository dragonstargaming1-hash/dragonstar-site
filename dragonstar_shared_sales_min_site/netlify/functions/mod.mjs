
import { getStore } from '@netlify/blobs';
const STORE = 'dstar-sales';
const KEY = 'listings.json';
export default async (req, context) => {
  if (req.method === 'OPTIONS') return new Response('', { status: 204, headers: cors() });
  if (req.method !== 'DELETE') return json({ error:'Method not allowed' }, 405);
  const token = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!token || token !== process.env.ADMIN_TOKEN) return json({ error:'Unauthorized' }, 401);
  const url = new URL(req.url); const id = url.searchParams.get('id');
  if(!id) return json({ error:'Missing id' }, 400);
  const store = getStore(STORE);
  const text = await store.get(KEY, { type: 'text' });
  const arr = text ? JSON.parse(text) : [];
  const next = arr.filter(x => x.id !== id);
  await store.set(KEY, JSON.stringify(next));
  return json({ ok:true, removed:id });
};
function cors(){ return {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Content-Type, Authorization','Access-Control-Allow-Methods':'GET, POST, OPTIONS, DELETE'}; }
function json(data, status=200){ return new Response(JSON.stringify(data), { status, headers: { 'Content-Type':'application/json', ...cors() } }); }
