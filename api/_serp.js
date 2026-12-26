module.exports.serp = async params => {
  if (!process.env.SERPAPI_KEY) throw new Error('Falta SERPAPI_KEY na Vercel');
  const q = new URLSearchParams({ ...params, hl: 'pt-br', api_key: process.env.SERPAPI_KEY });
  const r = await fetch(`https://serpapi.com/search.json?${q}`);
  const dados = await r.json();
  if (!r.ok) throw new Error(dados.error || `Erro ${r.status}`);
  return dados;
};

module.exports.rota = fn => async (req, res) => {
  try { res.status(200).json(await fn(req.query)); }
  catch (e) { res.status(500).json({ erro: e.message }); }
};