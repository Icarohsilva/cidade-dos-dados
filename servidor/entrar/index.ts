// Função "cidade-entrar": cria conta com apelido e senha. O login depois é direto no Supabase Auth, com o endereço fictício do apelido.
// É aberta (quem se cadastra ainda não tem login), por isso valida tudo e limita cadastros por endereço de rede.
import { createClient } from "npm:@supabase/supabase-js@2";

const ORIGENS = ["https://icarohsilva.github.io", "http://localhost:8080"];
const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false, autoRefreshToken: false } });

async function rede(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "sem";
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("cidade:" + ip));
  return [...new Uint8Array(h)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req: Request) => {
  const o = req.headers.get("origin") ?? "";
  const cab = {
    "Access-Control-Allow-Origin": ORIGENS.includes(o) ? o : ORIGENS[0],
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
    "Content-Type": "application/json",
  };
  const diz = (r: string, s = 200) => new Response(JSON.stringify({ r }), { status: s, headers: cab });
  if (req.method === "OPTIONS") return new Response(null, { headers: cab });
  if (req.method !== "POST") return diz("metodo", 405);
  try {
    const t = await req.text();
    if (t.length > 1000) return diz("invalido", 400);
    const { apelido, senha } = JSON.parse(t);
    if (typeof apelido !== "string" || typeof senha !== "string") return diz("invalido", 400);
    if (senha.length < 8 || senha.length > 72) return diz("senha_curta", 400);
    const l = await sb.rpc("cdd_srv_livre", { a: apelido, ip: await rede(req) });
    if (l.error) throw l.error;
    if (!String(l.data).startsWith("chave:")) return diz(l.data, l.data === "devagar" ? 429 : 400);
    const u = await sb.auth.admin.createUser({ email: `${l.data.slice(6)}@cidade-dos-dados.invalid`, password: senha, email_confirm: true });
    if (u.error) {
      if (/already|exists/i.test(u.error.message)) return diz("apelido_usado", 400);
      if (/password/i.test(u.error.message)) return diz("senha_fraca", 400);
      throw u.error;
    }
    const p = await sb.rpc("cdd_srv_perfil", { u: u.data.user.id, a: apelido });
    if (p.error || p.data !== "ok") {
      await sb.auth.admin.deleteUser(u.data.user.id);
      return diz(p.data ?? "erro", 400);
    }
    return diz("ok");
  } catch (e) {
    console.error("cidade-entrar", (e as Error)?.message);
    return diz("erro", 500);
  }
});
