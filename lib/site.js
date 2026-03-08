function normalizeUrl(value) {
    if (!value) {
        return '';
    }

    const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
    return withProtocol.replace(/\/+$/, '');
}

export function getSiteUrl() {
    const configured = process.env.NEXT_PUBLIC_SITE_URL;
    const productionUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
    const previewUrl = process.env.VERCEL_URL;

    return (
        normalizeUrl(configured) ||
        normalizeUrl(productionUrl) ||
        normalizeUrl(previewUrl) ||
        'http://localhost:3000'
    );
}
