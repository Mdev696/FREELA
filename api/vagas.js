const { serp, rota } = require('./_serp');
module.exports = rota(async ({ area, estado, pais, nivel }) => {
    const us = pais === 'us';
    const onde = estado === 'Todos' ? (us ? 'USA' : 'Brasil') : estado;
    const niveis = { junior: us ? 'junior' : 'júnior', pleno: us ? 'mid level' : 'pleno', senior: us ? 'senior' : 'sênior' };
    const n = niveis[nivel] || '';
    const cargos = {
        dev: us ? 'remote freelance full stack developer' : 'desenvolvedor full stack',
        ti: us ? 'IT support technician' : 'técnico de suporte N1'
    };
    const areas = area === 'todos' ? ['dev', 'ti'] : [area];
    const listas = await Promise.all(areas.map(async x => {
        const d = await serp({ engine: 'google_jobs', q: `${cargos[x]} ${n} ${onde}`, gl: us ? 'us' : 'br', hl: us ? 'en' : 'pt-br' });
        return d.jobs_results || [];
    }));
    return listas.flat().map(v => ({
        titulo: v.title, empresa: v.company_name, local: v.location,
        texto: v.description, quando: v.detected_extensions?.posted_at, link: v.apply_options?.[0]?.link
    }));
});