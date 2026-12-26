const { serp, rota } = require('./_serp');

module.exports = rota(async ({ termo, cidade }) => {
    const dados = await serp({ engine: 'google_maps', type: 'search', q: `${termo} em ${cidade}` });
    return (dados.local_results || []).map(p => ({
        id: p.place_id, nome: p.title, endereco: p.address, telefone: p.phone, site: p.website,
        mapa: `https://www.google.com/maps/search/?${new URLSearchParams({ api: 1, query: p.title, query_place_id: p.place_id })}`
    }));
});