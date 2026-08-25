'use client'

export function OrganizationSchema() {
    const siteUrl = 'https://ssgacas.com'
    const siteName = 'SSGA CAs'

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'AccountingService',
        name: siteName,
        url: siteUrl,
        logo: `${siteUrl}/assets/images/logo/ssgaca-logo.svg`,
        sameAs: [
            'https://www.linkedin.com/company/ssga-cas',
            'https://twitter.com/ssgacas',
            'https://www.facebook.com/ssgacas',
        ],
        telephone: '+91-99538-56288',
        email: 'info@ssgaca.com',
        address: {
            '@type': 'PostalAddress',
            streetAddress: '192, GF, Pocket D-2, Pocket 2, Sector 11, Rohini',
            addressLocality: 'Delhi',
            addressRegion: 'Delhi',
            postalCode: '110085',
            addressCountry: 'IN',
        },
        areaServed: 'IN',
        priceRange: '$$',
        description: 'Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory.',
        foundingDate: '2010',
        knowsAbout: [
            'Statutory Audit',
            'Internal Audit',
            'Forensic Audit',
            'Due Diligence',
            'Risk Assessment',
            'Income Tax Litigation',
            'Corporate Law Disputes',
            'GST Compliance & Litigation',
            'Transfer Pricing',
            'DTAA Advisory',
            'Cross-Border Taxation',
            'Expat Taxation',
            'Foreign Investment Compliance',
            'NRI Tax Filing',
            'Foreign Remittance Compliance',
            'NRI Property Taxation',
            'Company Formation',
            'LLP Registration',
            'ROC Compliance',
            'Business Restructuring',
            'Corporate Governance',
            'Resident Director Services',
            'Virtual Office Services',
            'Bookkeeping Services',
            'Payroll Processing',
            'Virtual CFO Services',
            'Personal Tax Filing',
            'Corporate Tax Filing',
        ],
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}

export function WebSiteSchema() {
    const siteUrl = 'https://ssgacas.com'
    const siteName = 'SSGA CAs'

    const schema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: siteName,
        url: siteUrl,
        potentialAction: {
            '@type': 'SearchAction',
            target: {
                '@type': 'EntryPoint',
                urlTemplate: `${siteUrl}/search?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}

export function ServiceSchema({ service, category, categorySlug, siteUrl = 'https://ssgacas.com' }) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: service.name,
        description: service.description,
        url: `${siteUrl}/services/${categorySlug}/${service.slug}`,
        provider: {
            '@type': 'Organization',
            name: 'SSGA CAs',
            url: siteUrl,
            logo: `${siteUrl}/assets/images/logo/ssgaca-logo.svg`,
        },
        serviceType: category,
        areaServed: {
            '@type': 'Country',
            name: 'India',
        },
        availableChannel: {
            '@type': 'ServiceChannel',
            serviceUrl: `${siteUrl}/contact`,
            availableLanguage: ['English', 'Hindi'],
        },
        ...(service.metaDescription && { description: service.metaDescription }),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}

export function BreadcrumbSchema({ breadcrumbs }) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: item.url,
        })),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}

export function FAQSchema({ faqs }) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}

export function WebPageSchema({ name, description, url, image, datePublished, dateModified, author }) {
    const schema = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name,
        description,
        url,
        ...(image && { image }),
        ...(datePublished && { datePublished }),
        ...(dateModified && { dateModified }),
        ...(author && {
            author: {
                '@type': 'Organization',
                name: author,
            },
        }),
        isPartOf: {
            '@type': 'WebSite',
            name: 'SSGA CAs',
            url: 'https://ssgacas.com',
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    )
}