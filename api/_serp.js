const env = process.env;
async function serp(params) {
    const q = new URLSearchParams({ ...params, api_key: env.SERPAPI_KEY });
    const r = await fetch(`https://serpapi.com/search.json?${q}`);
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || `Erro ${r.status}`);
    return d;
}
// Só o e-mail autorizado, logado no Supabase, pode gastar buscas
const rota = fn => async (req, res) => {
    try {
        const r = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, {
            headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: req.headers.authorization || '' }
        });
        const user = r.ok ? await r.json() : {};
        if (!env.EMAIL_PERMITIDO || user.email !== env.EMAIL_PERMITIDO.toLowerCase())
            return res.status(401).json({ erro: 'Acesso não autorizado.' });
        res.status(200).json(await fn(req.query));
    } catch (e) { res.status(500).json({ erro: e.message }); }
};
module.exports = { serp, rota };