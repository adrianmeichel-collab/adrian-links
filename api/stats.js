// Fonction serverless (Vercel) : renvoie le nombre d'abonnés.
// Les clés restent côté serveur (variables d'environnement), jamais dans la page.
//
// - YouTube   : automatique (clé API YouTube Data v3)
// - Instagram : automatique (jeton Instagram API, compte pro ou créateur)
// - TikTok    : pas d'API publique simple -> chiffre à mettre à la main
//               dans la variable TIKTOK_FOLLOWERS (ex. 15900), sinon la page
//               garde le chiffre écrit dans index.html.

const YT_HANDLE = process.env.YOUTUBE_HANDLE || 'adrianmeichel6447';

async function getYouTube() {
  const key = process.env.YOUTUBE_API_KEY;
  if (!key) return null;
  const url =
    'https://www.googleapis.com/youtube/v3/channels?part=statistics' +
    '&forHandle=' + encodeURIComponent(YT_HANDLE) +
    '&key=' + encodeURIComponent(key);
  const r = await fetch(url);
  if (!r.ok) return null;
  const data = await r.json();
  const stats = data.items && data.items[0] && data.items[0].statistics;
  if (!stats || stats.hiddenSubscriberCount) return null;
  return Number(stats.subscriberCount);
}

async function getInstagram() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return null;
  const url =
    'https://graph.instagram.com/v23.0/me?fields=followers_count' +
    '&access_token=' + encodeURIComponent(token);
  const r = await fetch(url);
  if (!r.ok) return null;
  const data = await r.json();
  return typeof data.followers_count === 'number' ? data.followers_count : null;
}

function getTikTok() {
  const n = Number(process.env.TIKTOK_FOLLOWERS);
  return Number.isFinite(n) && n > 0 ? n : null;
}

async function safe(fn) {
  try { return await fn(); } catch (e) { return null; }
}

module.exports = async (req, res) => {
  const [youtube, instagram] = await Promise.all([safe(getYouTube), safe(getInstagram)]);
  const tiktok = getTikTok();

  // Cache 10 min côté Vercel : évite de dépasser les quotas des API.
  res.setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=3600');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.status(200).json({ youtube, instagram, tiktok, updatedAt: new Date().toISOString() });
};
