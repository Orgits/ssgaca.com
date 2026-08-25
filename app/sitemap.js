import { serviceCategories, allServices } from '@/lib/services'

export default function sitemap() {
    const baseUrl = 'https://ssgacas.com'
    const lastModified = new Date()

    const staticPages = [
        {
            url: baseUrl,
            lastModified,
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/about`,
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services`,
            lastModified,
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/industries`,
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/insights`,
            lastModified,
            changeFrequency: 'weekly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/faq`,
            lastModified,
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/blog3`,
            lastModified,
            changeFrequency: 'weekly',
            priority: 0.7,
        },
    ]

    const serviceCategoryPages = serviceCategories.map(cat => ({
        url: `${baseUrl}${cat.href}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.8,
    }))

    // Use root-level service URLs (actual pages that exist)
    const serviceDetailPages = allServices.map(service => ({
        url: `${baseUrl}/services/${service.slug}`,
        lastModified,
        changeFrequency: 'monthly',
        priority: 0.7,
    }))

    return [...staticPages, ...serviceCategoryPages, ...serviceDetailPages]
}