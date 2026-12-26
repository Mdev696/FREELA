const { serp, rota } = require('./_serp');
module.exports = rota(async ({ area, estado, pais }) => {
    const us = pais === 'us';
    const cargo = area === 'ti'
        ? (us ? 'IT support technician' : 'técnico de suporte N1')
        : (us ? 'remote freelance full stack developer' : 'desenvolvedor full stack');
    const d = await serp({ engine: 'google_jobs', q: `${cargo} ${estado}`, gl: us ? 'us' : 'br', hl: us ? 'en' : 'pt-br' });
    return (d.jobs_results || []).map(v => ({
        titulo: v.title, empresa: v.company_name, local: v.location,
        texto: v.description, quando: v.detected_extensions?.posted_at, link: v.apply_options?.[0]?.link
    }));
});