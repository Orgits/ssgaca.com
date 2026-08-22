export default function sitemap() {
    const baseUrl = 'https://ssgacas.com'
    
    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 1.0,
        },
        {
            url: `${baseUrl}/about`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/services`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.9,
        },
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.8,
        },
        {
            url: `${baseUrl}/industries`,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 0.7,
        },
        {
            url: `${baseUrl}/insights`,
            lastModified: new Date(),
            changeFrequency: 'weekly',
            priority: 0.7,
        },
    ]

    const serviceCategoryPages = [
        `${baseUrl}/services/audit-assurance`,
        `${baseUrl}/services/taxation`,
        `${baseUrl}/services/international-taxation`,
        `${baseUrl}/services/corporate-compliance`,
        `${baseUrl}/services/nri-services`,
        `${baseUrl}/services/accounting-finance`,
        `${baseUrl}/services/gst-compliance`,
        `${baseUrl}/services/business-infrastructure`,
    ].map(url => ({
        url,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
    }))

    const serviceDetailPages = [
        // Audit & Assurance
        `${baseUrl}/services/audit-assurance/statutory-audit`,
        `${baseUrl}/services/audit-assurance/internal-audit`,
        `${baseUrl}/services/audit-assurance/forensic-audit`,
        `${baseUrl}/services/audit-assurance/due-diligence`,
        `${baseUrl}/services/audit-assurance/risk-assessment`,
        // Taxation
        `${baseUrl}/services/taxation/income-tax-litigation`,
        `${baseUrl}/services/taxation/corporate-law-disputes`,
        `${baseUrl}/services/taxation/personal-tax-filing`,
        `${baseUrl}/services/taxation/corporate-tax-filing`,
        // International Taxation
        `${baseUrl}/services/international-taxation/transfer-pricing`,
        `${baseUrl}/services/international-taxation/dtaa`,
        `${baseUrl}/services/international-taxation/cross-border-taxation`,
        `${baseUrl}/services/international-taxation/expat-taxation`,
        `${baseUrl}/services/international-taxation/foreign-investment-compliance`,
        // Corporate Compliance
        `${baseUrl}/services/corporate-compliance/company-formation`,
        `${baseUrl}/services/corporate-compliance/llp-registration`,
        `${baseUrl}/services/corporate-compliance/roc-compliances`,
        `${baseUrl}/services/corporate-compliance/business-restructuring`,
        `${baseUrl}/services/corporate-compliance/corporate-governance`,
        // NRI Services
        `${baseUrl}/services/nri-services/nri-tax-filing`,
        `${baseUrl}/services/nri-services/foreign-remittance-compliance`,
        `${baseUrl}/services/nri-services/property-taxation-nri`,
        // Accounting & Finance
        `${baseUrl}/services/accounting-finance/bookkeeping`,
        `${baseUrl}/services/accounting-finance/payroll-processing`,
        `${baseUrl}/services/accounting-finance/virtual-cfo`,
        // Business Infrastructure
        `${baseUrl}/services/business-infrastructure/virtual-office`,
        `${baseUrl}/services/business-infrastructure/resident-director`,
    ].map(url => ({
        url,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
    }))

    return [...staticPages, ...serviceCategoryPages, ...serviceDetailPages]
}