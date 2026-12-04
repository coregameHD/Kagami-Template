// Best-effort proxy for a public Facebook post's Open Graph tags. Facebook
// has no public API for this without app credentials and a Page access
// token, and it frequently serves a login wall instead of the real page to
// anonymous server-side requests — so this can fail even for a genuinely
// public post. On any such failure the caller should fall back to pasting
// the text manually.
const OG_TAG_RE = /<meta[^>]+property=["']og:([a-z:]+)["'][^>]+content=["']([^"']*)["'][^>]*>/gi;
const ARTICLE_TIME_RE = /<meta[^>]+property=["']article:published_time["'][^>]+content=["']([^"']*)["'][^>]*>/i;

function decodeEntities(str) {
  return str
    .replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

module.exports = async (req, res) => {
  const url = (req.query.url || '').trim();
  if (!/^https:\/\/(www\.|m\.|web\.)?facebook\.com\//i.test(url)) {
    res.status(400).json({ error: 'A facebook.com post URL is required' });
    return;
  }

  try {
    const upstream = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36',
        Accept: 'text/html',
      },
    });
    const html = await upstream.text();

    const tags = {};
    let m;
    while ((m = OG_TAG_RE.exec(html))) tags[m[1]] = decodeEntities(m[2]);
    const timeMatch = ARTICLE_TIME_RE.exec(html);

    if (!tags.description) {
      // Most common cause: Facebook answered with a login-wall page instead
      // of the post, which carries no og:description.
      res.status(502).json({ error: "Couldn't read that post's text — Facebook may have blocked the request. Paste it manually." });
      return;
    }

    res.setHeader('Cache-Control', 's-maxage=300');
    res.status(200).json({
      description: tags.description,
      publishedTime: timeMatch ? timeMatch[1] : '',
    });
  } catch (err) {
    res.status(502).json({ error: 'Failed to reach Facebook', detail: err.message });
  }
};
