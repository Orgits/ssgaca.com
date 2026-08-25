export default function robots() {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: [
                    '/admin/',
                    '/api/',
                    '/_next/',
                    '/*.json$',
                    '/*.xml$',
                    '/search',
                    '/cart',
                    '/checkout',
                    '/account',
                    '/login',
                    '/register',
                    '/password',
                ],
            },
            {
                userAgent: 'CCBot',
                disallow: '/',
            },
        ],
        sitemap: 'https://ssgacas.com/sitemap.xml',
        host: 'https://ssgacas.com',
    }
}