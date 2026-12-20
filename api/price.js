// Today's Steam price in Thai Baht, straight from Steam's Thai store.
//
// IsThereAnyDeal was tried first, but it doesn't track Steam's Thai region and
// silently answers country=TH in USD — so the price comes from Steam itself
// (cc=th pins the store to Thailand and THB). No API key needed.
//
// Usage:
//   /api/price?appid=292030  -> { price, regular, cut, currency, expiry, url }
//     price/regular are numbers in THB, cut is the discount percent (0 when
//     not on sale), expiry is an ISO timestamp of the sale end or null.
const STORE = 'https://store.steampowered.com';
// Past the age gate, so mature VNs serve their store page too.
const STORE_COOKIES = 'birthtime=0; lastagecheckage=1-0-1990; wants_mature_content=1';

// appdetails has the price but not when a sale ends; the store page embeds
// each package's active discounts with a unix `discount_end_date`. Pick the
// discount whose amount matches the headline price cut (the page can list
// several editions), else the first one. Best-effort: null on any miss.
async function saleEnd(appid, discountAmount) {
  try {
    const res = await fetch(`${STORE}/app/${appid}/?cc=th&l=english`, { headers: { Cookie: STORE_COOKIES } });
    if (!res.ok) return null;
    const html = (await res.text()).replace(/&quot;/g, '"');
    const discounts = [...html.matchAll(/"discount_amount":"?(\d+)"?[^}]*?"discount_end_date":(\d+)/g)]
      .map((m) => ({ amount: Number(m[1]), end: Number(m[2]) }));
    const hit = discounts.find((d) => d.amount === discountAmount) || discounts[0];
    return hit ? new Date(hit.end * 1000).toISOString() : null;
  } catch {
    return null;
  }
}

module.exports = async (req, res) => {
  const appid = (req.query.appid || '').trim();
  if (!/^\d+$/.test(appid)) {
    res.status(400).json({ error: 'appid (Steam app number) required' });
    return;
  }

  try {
    const upstream = await fetch(`${STORE}/api/appdetails?appids=${appid}&cc=th&filters=price_overview`);
    if (!upstream.ok) throw new Error(`Steam answered ${upstream.status}`);
    const entry = (await upstream.json())?.[appid];
    if (!entry?.success) {
      res.status(404).json({ error: 'Not found on the Thai Steam store' });
      return;
    }
    const p = entry.data?.price_overview;
    // Free games and unreleased/not-for-sale ones carry no price_overview.
    if (!p) {
      res.status(404).json({ error: 'No Thai Steam price (free or not on sale yet)' });
      return;
    }
    if (p.currency !== 'THB') throw new Error(`Steam answered in ${p.currency}, not THB`);

    const cut = p.discount_percent || 0;
    const expiry = cut ? await saleEnd(appid, p.initial - p.final) : null;

    // Prices move with sales; half an hour is fresh enough for a post.
    res.setHeader('Cache-Control', 's-maxage=1800');
    res.status(200).json({
      price: p.final / 100,
      regular: p.initial / 100,
      cut,
      currency: p.currency,
      expiry,
      url: `${STORE}/app/${appid}/`,
    });
  } catch (err) {
    res.status(502).json({ error: 'Failed to reach Steam', detail: err.message });
  }
};
