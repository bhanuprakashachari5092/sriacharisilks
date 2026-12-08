const SITE_URL = 'https://www.sriacharisilks.live';
const DEFAULT_IMAGE = `${SITE_URL}/images/hero_saree_1773046351760.png`;

function upsertMeta(attrName, attrValue, content) {
    if (!content) return;
    let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
}

function upsertCanonical(url) {
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
    }
    link.setAttribute('href', url);
}

function upsertJsonLd(schemaObj) {
    const existing = document.getElementById('dynamic-ld-json');
    if (!schemaObj) {
        if (existing) existing.remove();
        return;
    }
    const script = existing || document.createElement('script');
    script.id = 'dynamic-ld-json';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaObj);
    if (!existing) {
        document.head.appendChild(script);
    }
}

export function applySeo({
    title,
    description,
    path = '/',
    image = DEFAULT_IMAGE,
    robots = 'index, follow',
    type = 'website',
    jsonLd = null
}) {
    const cleanPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;
    const resolvedImage = image && image.startsWith('http') ? image : `${SITE_URL}${image || '/images/hero_saree_1773046351760.png'}`;

    if (title) document.title = title;
    upsertMeta('name', 'title', title);
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', robots);
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:image', resolvedImage);

    // Twitter
    upsertMeta('name', 'twitter:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedImage);

    upsertJsonLd(jsonLd);
}
