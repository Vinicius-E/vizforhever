/* Página privada das respostas. Só abre com o login do Cloudflare Access:
   sem a configuração (ACCESS_TEAM e ACCESS_AUD) ou sem um login válido, recusa. */
import { preparar, DIAS } from '../_banco.js';

const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const json = s => JSON.parse(new TextDecoder().decode(b64(s)));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function liberado(request, env) {
  try {
    if (!env.ACCESS_TEAM || !env.ACCESS_AUD) return false;
    const [h, p, s] = (request.headers.get('cf-access-jwt-assertion') || '').split('.');
    const cab = json(h), corpo = json(p), iss = 'https://' + env.ACCESS_TEAM;
    if (cab.alg !== 'RS256' || corpo.iss !== iss || !(corpo.exp * 1000 > Date.now())) return false;
    if (![].concat(corpo.aud).includes(env.ACCESS_AUD)) return false;
    const { keys } = await (await fetch(iss + '/cdn-cgi/access/certs')).json();
    const jwk = keys.find(k => k.kid === cab.kid);
    const alg = { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' };
    const chave = await crypto.subtle.importKey('jwk', jwk, alg, false, ['verify']);
    return await crypto.subtle.verify(alg, chave, b64(s), new TextEncoder().encode(h + '.' + p));
  } catch { return false; }
}

const pagina = (corpo, status = 200) => new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Respostas | VIZFORHEVER</title><style>body{margin:0 auto;max-width:640px;padding:20px;background:#0b0b0b;color:#f1f1ed;font:16px/1.5 system-ui,sans-serif}article{border:1px solid #333;border-radius:4px;padding:16px;margin:16px 0}dt{color:#a8a8a3;font-size:13px;margin-top:10px}dd{margin:0;white-space:pre-line}a{color:#ea5c63}button{min-height:44px;padding:0 16px;background:none;border:1px solid #666;color:inherit;border-radius:2px}</style>' + corpo + '</html>',
  { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'" } });

export async function onRequest({ request, env }) {
  if (!await liberado(request, env)) return pagina('<h1>Acesso restrito</h1>', 403);
  if (!env.DB) return pagina('<h1>Banco ainda não ligado</h1>', 503);
  await preparar(env.DB);

  if (request.method === 'POST') {
    if (request.headers.get('origin') !== new URL(request.url).origin) return pagina('<h1>Pedido recusado</h1>', 403);
    const id = Number((await request.formData()).get('id'));
    if (Number.isInteger(id)) await env.DB.prepare('DELETE FROM respostas WHERE id = ?').bind(id).run();
    return new Response(null, { status: 303, headers: { location: new URL(request.url).pathname } });
  }

  const { results } = await env.DB.prepare('SELECT * FROM respostas ORDER BY criado DESC LIMIT 200').all();
  const quando = t => new Date(t).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' });
  const cartoes = results.map(r => {
    const n = r.zap.replace(/\D/g, ''), fone = n.length <= 11 ? '55' + n : n;
    return '<article><h2>' + esc(r.nome) + '</h2><p>' + esc(quando(r.criado)) + ' · <a href="https://wa.me/' + fone + '">Chamar no WhatsApp ' + esc(r.zap) + '</a></p><dl>' +
      JSON.parse(r.respostas).map(([q, a]) => '<dt>' + esc(q) + '</dt><dd>' + esc(a) + '</dd>').join('') +
      '</dl><details><summary>Apagar esta resposta</summary><form method="post"><input type="hidden" name="id" value="' + r.id + '"><p><button>Apagar de vez</button></p></form></details></article>';
  }).join('');
  return pagina('<h1>Respostas</h1><p>Cada uma é apagada depois de ' + DIAS + ' dias.</p>' + (cartoes || '<p>Nenhuma resposta ainda.</p>'));
}
