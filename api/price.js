// Today's Steam price in Thai Baht, via the IsThereAnyDeal API
// (docs.isthereanydeal.com). Needs an ITAD API key in the ITAD_API_KEY env var
// (Vercel project settings → Environment Variables); the key stays server-side.
//
// Usage:
//   /api/price?appid=1290  -> { price, regular, cut, currency, expiry, url }
//     price/regular are numbers in `currency` (THB), cut is the discount
//     percent (0 when not on sale), expiry is an ISO timestamp or null.
const ITAD = 'https://api.isthereanydeal.com';
const STEAM_SHOP_ID = 61;

async function itad(path, init = {}) {
  const res = await fetch(`${ITAD}${path}`, {
    ...init,
    headers: { 'ITAD-API-Key': process.env.ITAD_API_KEY, Accept: 'application/json', ...init.headers },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw Object.assign(new Error(data?.reason_phrase || `ITAD answered ${res.status}`), { status: 502 });
  return data;
}

module.exports = async (req, res) => {
  const appid = (req.query.appid || '').trim();
  if (!/^\d+$/.test(appid)) {
    res.status(400).json({ error: 'appid (Steam app number) required' });
    return;
  }
  if (!process.env.ITAD_API_KEY) {
    res.status(500).json({ error: 'ITAD_API_KEY is not set on the server' });
    return;
  }

  try {
    const lookup = await itad(`/games/lookup/v1?appid=${appid}`);
    if (!lookup?.found) {
      res.status(404).json({ error: 'Not found on IsThereAnyDeal' });
      return;
    }

    const prices = await itad(`/games/prices/v3?country=TH&shops=${STEAM_SHOP_ID}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify([lookup.game.id]),
    });
    const deal = prices?.[0]?.deals?.find((d) => d.shop?.id === STEAM_SHOP_ID);
    if (!deal) {
      res.status(404).json({ error: 'No Steam price in Thailand' });
      return;
    }

    // Prices move with sales; half an hour is fresh enough for a post.
    res.setHeader('Cache-Control', 's-maxage=1800');
    res.status(200).json({
      price: deal.price.amount,
      regular: deal.regular.amount,
      cut: deal.cut || 0,
      currency: deal.price.currency,
      expiry: deal.expiry || null,
      url: deal.url,
    });
  } catch (err) {
    res.status(err.status || 502).json({ error: 'Failed to reach IsThereAnyDeal', detail: err.message });
  }
};
