async function api(url, opts) {
    const r = await fetch(url, opts);
    const txt = await r.text();
    if (!r.ok) throw new Error(`Erro ${r.status}: ${txt.slice(0, 300)}`);
    return txt ? JSON.parse(txt) : null;
}

const temBanco = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_KEY);

const banco = (rota, opts = {}) => api(`${process.env.SUPABASE_URL}/rest/v1/${rota}`, {
    ...opts,
    headers: {
        apikey: process.env.SUPABASE_KEY,
        Authorization: `Bearer ${process.env.SUPABASE_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates'
    }
});

// Confere a senha antes de executar qualquer rota
const proteger = rota => async (req, res) => {
    const senha = process.env.APP_SENHA;
    if (!senha || req.headers['x-senha'] !== encodeURIComponent(senha))
        return res.status(401).json({ erro: 'Senha incorreta ou APP_SENHA não configurada.' });
    try {
        res.status(200).json(await rota(req));
    } catch (e) {
        res.status(500).json({ erro: e.message });
    }
};

module.exports = { api, banco, temBanco, proteger };