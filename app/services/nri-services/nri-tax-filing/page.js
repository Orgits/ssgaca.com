import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"
import { BreadcrumbSchema, ServiceSchema, FAQSchema, WebPageSchema } from "@/components/seo/StructuredData"

const siblingServices = getSiblingServices("nri-tax-filing")
const relatedCategories = getRelatedCategories("/services/international-taxation")

const faqs = [
    { id: 1, question: "Who needs to file NRI tax returns?", answer: "NRIs with income exceeding the basic exemption limit in India (₹2.5 lakh for individuals below 60) must file ITR. This includes rental income, capital gains, interest, dividends, and other Indian-source income." },
    { id: 2, question: "Which ITR form should NRIs use?", answer: "NRIs typically file ITR-2 (for individuals/HUFs without business income) or ITR-3 (with business/professional income). The correct form depends on income sources." },
    { id: 3, question: "How is residential status determined?", answer: "Residential status is based on physical presence in India during the financial year and preceding 4 years. It determines whether global income or only Indian income is taxable." },
    { id: 4, question: "Can NRIs claim DTAA benefits?", answer: "Yes, NRIs can claim DTAA benefits to avoid double taxation on income taxable in both India and their country of residence. This requires a Tax Residency Certificate (TRC) and Form 10F." },
    { id: 5, question: "What about TDS refunds for NRIs?", answer: "If TDS deducted exceeds actual tax liability, NRIs can claim refunds by filing ITR. We assist in TDS reconciliation with Form 26AS and refund claims." },
    { id: 6, question: "Can you help with repatriation of funds?", answer: "Yes, we assist with repatriation of funds abroad including Form 145/146 certification (renamed from Form 15CA/15CB), RBI compliance, and documentation for smooth bank processing." },
    { id: 7, question: "What are Lower/Nil TDS certificates?", answer: "Under the current Income-tax Act, NRIs can apply for Lower/Nil TDS certificates to reduce upfront TDS deduction on income like rent, capital gains, or interest. We assist in obtaining these certificates." },
    { id: 8, question: "What is the filing deadline for NRIs?", answer: "The due date is typically July 31 of the assessment year (or October 31 if audit is required). We ensure timely filing to avoid penalties and interest." },
]

const serviceData = {
    name: "NRI Tax Filing",
    slug: "nri-tax-filing",
    category: "International Tax, FEMA & NRI Advisory",
    categorySlug: "international-taxation",
    image: "/assets/images/services/NRI Tax Filing.png",
    metaTitle: "NRI Tax Filing Services India | ITR for Non-Residents — SSGA CAs",
    metaDescription: "Income tax return filing, DTAA relief, and TDS refund claims for NRIs — accurate, compliant filing under the Income-tax Act, 2025.",
    h1: "NRI Income Tax Return Filing",
    description: "Filing an Indian tax return from abroad shouldn't require guessing which income counts and which doesn't. SSGA CAs handles NRI tax filing end to end, so you claim every exemption you're entitled to and nothing you're not.",
    sections: [
        {
            heading: "When NRIs must file a return in India:",
            bullets: [
                "Income earned in India exceeds the basic exemption threshold in a financial year",
                "Capital gains arise from property, shares, or mutual funds",
                "A refund of excess TDS is due"
            ]
        },
        {
            heading: "What's taxable for NRIs:",
            bullets: [
                "Only income earned or received in India — salary received in India, rental income from Indian property, interest on NRO deposits and securities, and capital gains on Indian assets. Income earned and received outside India stays outside India's tax net."
            ]
        },
        {
            heading: "Reliefs and deductions available:",
            bullets: [
                "DTAA relief to avoid double taxation on the same income",
                "Standard deductions under the current Income-tax Act, 2025 (the familiar 80C and 80D limits carry forward unchanged, just under renumbered sections)",
                "Tax-free interest on NRE and FCNR deposits",
                "Lower/nil TDS certificate assistance to reduce upfront withholding"
            ]
        },
        {
            heading: "How we help:",
            bullets: [
                "We assess residential status and tax liability, compute income with every eligible deduction applied, structure DTAA relief where it applies, file the correct ITR on time, and follow through on TDS refund claims and fund repatriation."
            ]
        }
    ],
    whyChoose: [
        "Expertise in NRI taxation with years of experience",
        "End-to-end support – from tax planning to compliance",
        "Hassle-free filing with maximum refund optimization",
        "Quick turnaround and reliable advisory",
    ],
    ctaText: "File your NRI tax return with us →",
    ctaTitle: "Simplify Your NRI Tax Filing",
    ctaSubtitle: "End-to-end support – from tax planning to compliance. Hassle-free filing with maximum refund optimization.",
    ctaHref: "/contact",
}

const breadcrumbs = [
    { name: 'Home', url: 'https://ssgacas.com' },
    { name: 'Services', url: 'https://ssgacas.com/services' },
    { name: 'International Tax, FEMA & NRI Advisory', url: 'https://ssgacas.com/services/international-taxation' },
    { name: 'NRI Tax Filing', url: 'https://ssgacas.com/services/nri-services/nri-tax-filing' },
]

export const metadata = {
    title: serviceData.metaTitle,
    description: serviceData.metaDescription,
    keywords: ["NRI Tax Filing", "NRI ITR", "DTAA Benefits", "TDS Refund", "Repatriation", "Non-Resident Indian Tax", "Income-tax Act, 2025"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/nri-services/nri-tax-filing", siteName: "SSGA CAs", title: serviceData.metaTitle, description: serviceData.metaDescription, images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: serviceData.metaTitle, description: serviceData.metaDescription, images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function NRITaxFilingPage() {
    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            <ServiceSchema service={serviceData} category={serviceData.category} />
            <WebPageSchema
                name={`${serviceData.name} | SSGA CAs`}
                description={serviceData.metaDescription}
                url="https://ssgacas.com/services/nri-services/nri-tax-filing"
                image="https://ssgacas.com/assets/images/services/NRI Tax Filing.png"
                author="SSGA CAs"
            />
            <FAQSchema faqs={faqs} />
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="NRI Tax Filing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">{serviceData.h1}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Simplify NRI tax filing with expert guidance and maximum refund optimization.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="NRI Tax Filing"
                        mainTitle="NRI Tax Filing"
                        mainDescription="Managing taxes from abroad can be complex. We simplify NRI tax filing and ensure full compliance with Indian laws while maximizing benefits available under the Income Tax Act."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Assess your residential status and tax liability",
                            "Compute income & apply eligible deductions",
                            "Optimize tax exposure with DTAA benefits",
                            "File the right ITR (ITR-2/3) on time",
                            "Assist in TDS refund claims & repatriation of funds abroad",
                            "Guidance on tax exemptions, deductions, and foreign tax credits",
                            "Lower/Nil TDS certificate assistance to reduce upfront tax liability",
                        ]}
                        whyChoose={[
                            "Expertise in NRI taxation with years of experience",
                            "End-to-end support – from tax planning to compliance",
                            "Hassle-free filing with maximum refund optimization",
                            "Quick turnaround and reliable advisory",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Simplify Your NRI Tax Filing"
                        ctaSubtitle="End-to-end support – from tax planning to compliance. Hassle-free filing with maximum refund optimization."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Tax, FEMA & NRI Advisory"
                        currentSlug="nri-tax-filing"
                        currentCategoryHref="/services/international-taxation"
                    />
                </div>
            </Layout>
        </>
    )
}