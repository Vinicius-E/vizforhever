/* Recebe o formulário de agendamento. Não registra nada em log. */
import { preparar } from '../_banco.js';

const POR_HORA = 30;
const diz = (status, ok) => new Response(JSON.stringify({ ok }), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const texto = (v, max) => typeof v === 'string' && v.trim() !== '' && v.length <= max;

export async function onRequestPost({ request, env }) {
  if (!env.DB) return diz(503, false);
  if (request.headers.get('origin') !== new URL(request.url).origin) return diz(403, false);

  const bruto = await request.text();
  if (bruto.length > 12000) return diz(413, false);
  let d;
  try { d = JSON.parse(bruto); } catch { return diz(400, false); }

  const itens = d && d.respostas;
  const valido = d && d.consentimento === true && texto(d.nome, 80) && texto(d.zap, 24) &&
    /^\d{10,15}$/.test(d.zap.replace(/\D/g, '')) &&
    Array.isArray(itens) && itens.length > 0 && itens.length <= 40 &&
    itens.every(p => Array.isArray(p) && p.length === 2 && texto(p[0], 200) && texto(p[1], 1500));
  if (!valido) return diz(400, false);

  await preparar(env.DB);
  const recentes = await env.DB.prepare('SELECT COUNT(*) AS n FROM respostas WHERE criado > ?').bind(Date.now() - 36e5).first();
  if (recentes.n >= POR_HORA) return diz(429, false);

  await env.DB.prepare('INSERT INTO respostas (criado, nome, zap, respostas) VALUES (?, ?, ?, ?)')
    .bind(Date.now(), d.nome.trim(), d.zap.trim(), JSON.stringify(itens)).run();
  return diz(201, true);
}
