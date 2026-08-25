import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"
import { BreadcrumbSchema, ServiceSchema, FAQSchema, WebPageSchema } from "@/components/seo/StructuredData"

const siblingServices = getSiblingServices("foreign-remittance-compliance")
const relatedCategories = getRelatedCategories("/services/international-taxation")

const faqs = [
    { id: 1, question: "What is Form 145/146?", answer: "As of 1 April 2026, under the Income-tax Act, 2025, Form 15CA has become Form 145, and Form 15CB has become Form 146. Form 145 is a declaration by the remitter for foreign remittances, and Form 146 is a certificate from a Chartered Accountant certifying tax compliance. Both are required for most outward remittances under RBI guidelines." },
    { id: 2, question: "When is Form 145/146 required?", answer: "Required for remittances exceeding ₹5 lakh per transaction or in aggregate during the financial year, and for all remittances chargeable to tax in India. Certain exemptions apply for specific purposes. The old Form 15CA/15CB are no longer valid for remittances on or after 1 April 2026." },
    { id: 3, question: "What is LRS?", answer: "Liberalized Remittance Scheme (LRS) allows resident individuals to remit up to USD 250,000 per financial year for permitted current/capital account transactions without prior RBI approval." },
    { id: 4, question: "Do you verify TDS on remittances?", answer: "Yes, we verify TDS applicability, rates, and compliance for all foreign payments including interest, royalties, technical fees, and other taxable payments to non-residents." },
    { id: 5, question: "Can you help with DTAA benefits for remittances?", answer: "Yes, we analyze applicable DTAA provisions to optimize withholding tax rates and claim treaty benefits before remittance, reducing tax leakage on cross-border payments." },
    { id: 6, question: "What documentation do you provide?", answer: "We provide end-to-end documentation including Form 145/146, TDS computations, DTAA benefit analysis, RBI reporting support, and bank documentation for smooth processing." },
    { id: 7, question: "How quickly can you certify?", answer: "We offer quick certification turnaround for urgent transactions, typically within 1-2 business days after receiving complete documentation." },
    { id: 8, question: "Do you serve both individuals and corporates?", answer: "Yes, we provide foreign remittance compliance services for individuals (LRS, gift, maintenance, education, medical) and corporates (imports, royalties, technical fees, dividends, ECB, ODI)." },
]

const serviceData = {
    name: "Foreign Remittance Compliance",
    slug: "foreign-remittance-compliance",
    category: "International Tax, FEMA & NRI Advisory",
    categorySlug: "international-taxation",
    image: "/assets/images/services/Foreign Remittance Compliance.png",
    metaTitle: "Foreign Remittance Compliance | Form 145 & 146 Certification — SSGA CAs",
    metaDescription: "FEMA-compliant foreign remittance certification — Form 145 (formerly 15CA) and Form 146 (formerly 15CB) — from SSGA CAs' cross-border tax team.",
    h1: "Foreign Remittance Compliance",
    description: "If you've sent money abroad from India before, you probably know the old Form 15CA/15CB routine. As of 1 April 2026, that routine has a new name: under the Income-tax Act, 2025, Form 15CA has become <strong>Form 145</strong>, and Form 15CB — the Chartered Accountant's certificate — has become <strong>Form 146</strong>. The underlying purpose hasn't changed (confirming tax has been properly accounted for before money leaves India), but the forms, the digital workflow, and in several cases the section references banks check against have. SSGA CAs handles this certification so your remittance clears the bank on the first attempt.",
    sections: [
        {
            heading: "Our foreign remittance compliance services include:",
            bullets: [
                "Form 145 & Form 146 certification for outward remittances",
                "TDS applicability verification on payments to non-residents",
                "FEMA and RBI advisory on outward remittance rules",
                "Assistance with Liberalized Remittance Scheme (LRS) transactions",
                "Documentation support built to clear bank scrutiny without back-and-forth",
                "DTAA benefit analysis before the remittance is made, not after"
            ]
        },
        {
            heading: "Commonly covered transactions:",
            bullets: [
                "Investment abroad, tuition and living expenses for students, NRO account repatriation, overseas property purchase, and professional/consulting fees to foreign service providers."
            ]
        }
    ],
    whyChoose: [
        "Team of CAs, CS, and FEMA experts with cross-border experience",
        "Quick certification turnaround for urgent transactions",
        "Error-free documentation to ensure smooth bank processing",
        "Comprehensive compliance advisory for individuals and corporates",
    ],
    ctaText: "Get your remittance certified →",
    ctaTitle: "Ensure Compliant Cross-Border Transfers",
    ctaSubtitle: "Quick certification turnaround, error-free documentation, and comprehensive compliance advisory for your foreign remittances.",
    ctaHref: "/contact",
}

const breadcrumbs = [
    { name: 'Home', url: 'https://ssgacas.com' },
    { name: 'Services', url: 'https://ssgacas.com/services' },
    { name: 'International Tax, FEMA & NRI Advisory', url: 'https://ssgacas.com/services/international-taxation' },
    { name: 'Foreign Remittance Compliance', url: 'https://ssgacas.com/services/nri-services/foreign-remittance-compliance' },
]

export const metadata = {
    title: serviceData.metaTitle,
    description: serviceData.metaDescription,
    keywords: ["Foreign Remittance", "Form 145", "Form 146", "Form 15CA", "Form 15CB", "LRS", "FEMA Compliance", "RBI Guidelines", "TDS on Remittance", "Income-tax Act, 2025"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/nri-services/foreign-remittance-compliance", siteName: "SSGA CAs", title: serviceData.metaTitle, description: serviceData.metaDescription, images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: serviceData.metaTitle, description: serviceData.metaDescription, images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function ForeignRemittanceCompliancePage() {
    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            <ServiceSchema service={serviceData} category={serviceData.category} />
            <WebPageSchema
                name={`${serviceData.name} | SSGA CAs`}
                description={serviceData.metaDescription}
                url="https://ssgacas.com/services/nri-services/foreign-remittance-compliance"
                image="https://ssgacas.com/assets/images/services/Foreign Remittance Compliance.png"
                author="SSGA CAs"
            />
            <FAQSchema faqs={faqs} />
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Foreign Remittance Compliance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">{serviceData.h1}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Compliant, seamless, and tax-efficient cross-border transactions under FEMA/RBI regulations.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Foreign Remittance Compliance"
                        mainTitle="Foreign Remittance Compliance"
                        mainDescription="Every remittance from India is strictly regulated under FEMA and monitored by RBI. We ensure your foreign remittances are compliant, seamless, and tax-efficient."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Form 145 & 146 Certification – Tax clearance certificates for remittances (renamed from Form 15CA/15CB)",
                            "Verification of TDS applicability on foreign payments",
                            "Advisory on FEMA & RBI guidelines for outward remittances",
                            "Assistance with Liberalized Remittance Scheme (LRS) transactions",
                            "End-to-end documentation support to avoid banking hurdles",
                            "Tax optimization by analyzing DTAA benefits before remittance",
                        ]}
                        whyChoose={[
                            "Team of CAs, CS, and FEMA experts with cross-border experience",
                            "Quick certification turnaround for urgent transactions",
                            "Error-free documentation to ensure smooth bank processing",
                            "Comprehensive compliance advisory for individuals and corporates",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Ensure Compliant Cross-Border Transfers"
                        ctaSubtitle="Quick certification turnaround, error-free documentation, and comprehensive compliance advisory for your foreign remittances."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Tax, FEMA & NRI Advisory"
                        currentSlug="foreign-remittance-compliance"
                        currentCategoryHref="/services/international-taxation"
                    />
                </div>
            </Layout>
        </>
    )
}