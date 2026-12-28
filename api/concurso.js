const { serp, rota } = require('./_serp');
module.exports = rota(async ({ area, estado }) => {
    const nome = area === 'enf' ? 'enfermagem' : 'tecnologia da informação';
    const d = await serp({
        engine: 'google', gl: 'br', hl: 'pt-br', tbs: 'qdr:m',
        q: `concurso público ${nome} edital inscrições abertas ${estado}`
    });
    return (d.organic_results || []).map(r => ({ titulo: r.title, link: r.link, resumo: r.snippet, fonte: r.source, data: r.date }));
});