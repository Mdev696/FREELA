const { serp, rota } = require('./_serp');

module.exports = rota(async ({ area, cidade }) => {
    const cargo = area === 'ti' ? 'técnico de suporte N1' : 'desenvolvedor full stack';
    const dados = await serp({ engine: 'google_jobs', q: `${cargo} ${cidade}`, gl: 'br' });
    return (dados.jobs_results || []).map(v => ({
        titulo: v.title, empresa: v.company_name, local: v.location, texto: v.description,
        quando: v.detected_extensions?.posted_at, candidatar: v.apply_options?.[0]?.link
    }));
});