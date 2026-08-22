export default function robots() {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/admin/', '/api/', '/_next/', '/*.json$', '/*.xml$'],
        },
        sitemap: 'https://ssgacas.com/sitemap.xml',
        host: 'https://ssgacas.com',
    }
}