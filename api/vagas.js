const { api, proteger } = require('./_comum');

module.exports = proteger(async req => {
    const { area, cidade } = req.query;
    const chave = process.env.SERPAPI_KEY;
    if (!chave) throw new Error('Falta SERPAPI_KEY');
    const cargo = area === 'ti' ? 'técnico de suporte N1' : 'desenvolvedor full stack';
    const q = new URLSearchParams({ engine: 'google_jobs', q: `${cargo} ${cidade}`, hl: 'pt-br', gl: 'br', api_key: chave });
    const dados = await api(`https://serpapi.com/search.json?${q}`);
    if (!dados.jobs_results && dados.error) throw new Error(dados.error);
    return (dados.jobs_results || []).map(v => ({
        titulo: v.title, empresa: v.company_name, local: v.location, texto: v.description,
        quando: v.detected_extensions?.posted_at, candidatar: v.apply_options?.[0]?.link
    }));
});