const { serp, rota } = require('./_serp');
const cargos = {
    dev: ['desenvolvedor full stack', 'full stack developer'],
    ti: ['técnico de suporte N1', 'IT support technician'],
    enf: ['enfermeiro', 'registered nurse'],
    tecenf: ['técnico de enfermagem', 'nursing assistant'],
    cuidador: ['cuidador home care', 'home caregiver']
};
module.exports = rota(async ({ area, estado, pais, nivel, contrato, modo }) => {
    const us = pais === 'us', i = us ? 1 : 0;
    const palavra = (mapa, chave) => mapa[chave]?.[i] || '';
    const tipo = palavra({ freela: ['freelancer', 'freelance'], clt: ['CLT', 'full time'], pj: ['PJ', 'contractor'], estagio: ['estágio', 'internship'] }, contrato);
    const local = palavra({ remoto: ['remoto', 'remote'], hibrido: ['híbrido', 'hybrid'], presencial: ['presencial', 'on-site'] }, modo);
    const n = contrato === 'estagio' ? '' : palavra({ junior: ['júnior', 'junior'], pleno: ['pleno', 'mid level'], senior: ['sênior', 'senior'] }, nivel);
    const onde = estado === 'Todos' ? (us ? 'USA' : 'Brasil') : estado;
    const areas = area === 'todos' ? ['dev', 'ti'] : [cargos[area] ? area : 'dev'];
    const listas = await Promise.all(areas.map(async x => {
        const d = await serp({ engine: 'google_jobs', q: `${cargos[x][i]} ${n} ${tipo} ${local} ${onde}`, gl: us ? 'us' : 'br', hl: us ? 'en' : 'pt-br' });
        return d.jobs_results || [];
    }));
    return listas.flat().map(v => ({
        titulo: v.title, empresa: v.company_name, local: v.location,
        texto: v.description, tipo: v.detected_extensions?.schedule_type, quando: v.detected_extensions?.posted_at, link: v.apply_options?.[0]?.link
    }));
});