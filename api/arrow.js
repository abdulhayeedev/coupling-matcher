// Serverless proxy: reads Arrow's Flexible Couplings category (id 19) from the public WooCommerce Store API.
module.exports = async (req, res) => {
  try {
    const base = 'https://arrowengineering.com/wp-json/wc/store/v1/products?per_page=100&category=19&page=';
    const out = [];
    let pages = 1;
    for (let p = 1; p <= pages && p <= 15; p++) {
      const r = await fetch(base + p, { headers: { 'user-agent': 'coupling-matcher/1.0' } });
      if (!r.ok) throw new Error('Arrow HTTP ' + r.status);
      pages = Number(r.headers.get('x-wp-totalpages')) || 1;
      for (const x of await r.json()) {
        const minor = x.prices && x.prices.currency_minor_unit != null ? x.prices.currency_minor_unit : 2;
        const attrs = {};
        (x.attributes || []).forEach(a => { attrs[a.name] = (a.terms || []).map(t => t.name).join(', '); });
        out.push({
          sku: x.sku || '',
          title: (x.name || '').replace(/&amp;/g, '&').replace(/&#8211;|&#8217;|&#038;/g, ' '),
          price: x.prices ? Number(x.prices.price) / Math.pow(10, minor) : 0,
          url: x.permalink || '',
          cats: (x.categories || []).map(c => c.name),
          attrs
        });
      }
    }
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
    res.status(200).json({ count: out.length, products: out });
  } catch (e) {
    res.status(502).json({ error: String(e.message || e) });
  }
};
