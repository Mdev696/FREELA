const { api, banco, temBanco, proteger } = require('./_comum');

module.exports = proteger(async req => {
    const { termo, cidade } = req.query;
    const chave = process.env.GOOGLE_API_KEY;
    if (!chave) throw new Error('Falta GOOGLE_API_KEY');
    const dados = await api('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': chave,
            'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress,places.nationalPhoneNumber,places.websiteUri,places.googleMapsUri'
        },
        body: JSON.stringify({ textQuery: `${termo} em ${cidade}`, languageCode: 'pt-BR', regionCode: 'BR' })
    });
    const status = {};
    if (temBanco()) for (const l of await banco('leads?select=place_id,status')) status[l.place_id] = l.status;
    return (dados.places || []).map(p => ({
        id: p.id, nome: p.displayName?.text, endereco: p.formattedAddress,
        telefone: p.nationalPhoneNumber, site: p.websiteUri, mapa: p.googleMapsUri,
        status: status[p.id] || 'novo'
    }));
});