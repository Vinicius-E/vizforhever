/* Banco das respostas (Cloudflare D1, ligado ao projeto com o nome DB). */
export const DIAS = 90;

export async function preparar(db) {
  await db.prepare('CREATE TABLE IF NOT EXISTS respostas (id INTEGER PRIMARY KEY AUTOINCREMENT, criado INTEGER NOT NULL, nome TEXT NOT NULL, zap TEXT NOT NULL, respostas TEXT NOT NULL)').run();
  /* apaga o que passou do prazo sempre que alguém envia ou abre o painel */
  await db.prepare('DELETE FROM respostas WHERE criado < ?').bind(Date.now() - DIAS * 864e5).run();
}
