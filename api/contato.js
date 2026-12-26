const dns = require('node:dns').promises;
const { rota } = require('./_serp');

async function baixar(endereco) {
    let url = new URL(endereco);
    for (let i = 0; i < 4; i++) {
        if (!['http:', 'https:'].includes(url.protocol)) return '';
        const { address } = await dns.lookup(url.hostname);
        // bloqueia endereços de rede interna
        if (/^(0\.|10\.|127\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::|f[cde])/i.test(address)) return '';
        const r = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(4000) });
        if (r.status >= 300 && r.status < 400) { url = new URL(r.headers.get('location'), url); continue; }
        return r.ok ? (await r.text()).slice(0, 500000) : '';
    }
    return '';
}

module.exports = rota(async ({ site }) => {
    let html = '';
    try { html = await baixar(site); } catch { }
    const zap = html.match(/(?:wa\.me\/|whatsapp\.com\/send\/?\?phone=)\+?(\d{10,15})/i);
    const email = (html.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g) || [])
        .find(e => !/\.(png|jpe?g|gif|webp|svg)$|sentry|wixpress|example|seuemail/i.test(e));
    return { whatsapp: zap?.[1], email };
});