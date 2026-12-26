const { serp, rota } = require('./_serp');
module.exports = rota(async ({ termo, estado, pais }) => {
    const us = pais === 'us';
    const d = await serp({
        engine: 'google_maps', type: 'search', hl: us ? 'en' : 'pt-br',
        q: us ? `${termo} in ${estado}, USA` : `${termo} em ${estado}, Brasil`
    });
    return (d.local_results || []).map(p => ({
        place_id: p.place_id, nome: p.title,
        endereco: p.address, telefone: p.phone, site: p.website
    }));
});