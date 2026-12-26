const { banco, temBanco, proteger } = require('./_comum');

module.exports = proteger(async req => {
    if (req.method !== 'POST') throw new Error('Use POST');
    if (!temBanco()) throw new Error('Configure o Supabase para salvar o status.');
    const { id, status } = req.body;
    await banco('leads?on_conflict=place_id', { method: 'POST', body: JSON.stringify({ place_id: id, status }) });
    return { ok: true };
});