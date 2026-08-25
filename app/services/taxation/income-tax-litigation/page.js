import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"
import { BreadcrumbSchema, ServiceSchema, FAQSchema, WebPageSchema } from "@/components/seo/StructuredData"

const siblingServices = getSiblingServices("income-tax-litigation")
const relatedCategories = getRelatedCategories("/services/taxation")

const faqs = [
    { id: 1, question: "What is income tax litigation?", answer: "Income tax litigation involves disputes between taxpayers and tax authorities regarding tax liability, assessments, penalties, and interpretations. It covers proceedings at CIT(A), ITAT, High Court, and Supreme Court levels." },
    { id: 2, question: "At which forums do you represent clients?", answer: "We represent clients at all appellate levels: Commissioner of Income Tax (Appeals) - CIT(A), Income Tax Appellate Tribunal (ITAT), High Courts, and the Supreme Court of India." },
    { id: 3, question: "What types of tax disputes do you handle?", answer: "We handle assessment/reassessment proceedings, penalty and prosecution matters, appeals against orders, advance ruling applications, settlement commission cases, and complex tax interpretation issues." },
    { id: 4, question: "What is the time limit for filing an appeal?", answer: "Appeal to CIT(A) must be filed within 30 days of receipt of order (extendable). Appeal to ITAT must be filed within 60 days of CIT(A) order. Timelines are critical - we ensure timely filing." },
    { id: 5, question: "Can you help with penalty proceedings?", answer: "Yes, we handle penalty proceedings under Sections 270A, 271, 272A, and other provisions, including defense against penalty imposition and appeals against penalty orders." },
    { id: 6, question: "What is the Settlement Commission?", answer: "The Income Tax Settlement Commission provides a forum for taxpayers to settle tax disputes by making full disclosure of undisclosed income. We assist in applications and proceedings before the Commission." },
    { id: 7, question: "Do you handle international tax disputes?", answer: "Yes, we handle cross-border tax disputes including transfer pricing adjustments, DTAA interpretation, foreign tax credit disputes, and MAP (Mutual Agreement Procedure) applications." },
    { id: 8, question: "What is your success rate in tax litigation?", answer: "While past results don't guarantee future outcomes, our team has a strong track record of favorable decisions at all appellate levels. We provide realistic assessments and strategic advice for each case." },
]

const serviceData = {
    name: "Income Tax Litigation",
    slug: "income-tax-litigation",
    category: "Tax & GST Litigation, Advisory and Dispute Resolution",
    categorySlug: "taxation",
    image: "/assets/images/services/Income tax litigation.png",
    metaTitle: "Income Tax Litigation Services | CIT(A), ITAT, High Court — SSGA CAs",
    metaDescription: "Expert representation in income tax assessments, appeals, and litigation under the Income-tax Act, 2025 — from notice response to final resolution.",
    h1: "Income Tax Litigation Services",
    description: "India's direct tax framework changed under everyone's feet on 1 April 2026, when the Income-tax Act, 2025 replaced the six-decade-old Income-tax Act, 1961. Section numbers, form names, and the \"Tax Year\" concept have all shifted — while the underlying tax positions and interpretive disputes very much haven't gone away. SSGA CAs represents individuals and businesses at every stage of income tax litigation, under both the new Act (for Tax Year 2026-27 onward) and the transitional provisions still governing earlier assessment years.",
    sections: [
        {
            heading: "Our income tax litigation services include:",
            bullets: [
                "Drafting and filing appeals before the Commissioner of Income Tax (Appeals), ITAT, High Court, and Supreme Court",
                "Representation in assessment and reassessment proceedings, including scrutiny and faceless assessment",
                "Handling of penalty and prosecution matters",
                "Advisory on complex or first-of-their-kind issues arising under the new Act's re-organised provisions",
                "Assistance with advance rulings and settlement/dispute-resolution mechanisms"
            ]
        }
    ],
    whyChoose: [
        "Experienced tax professionals with deep litigation expertise",
        "Strong representation backed by research-driven strategies",
        "End-to-end support — from filing to final resolution",
    ],
    ctaText: "Discuss a tax notice or ongoing assessment →",
    ctaTitle: "Resolve Tax Disputes with Confidence",
    ctaSubtitle: "With our litigation support, businesses and individuals can confidently address disputes, minimize exposure to tax risks, and safeguard their financial interests.",
    ctaHref: "/contact",
}

const breadcrumbs = [
    { name: 'Home', url: 'https://ssgacas.com' },
    { name: 'Services', url: 'https://ssgacas.com/services' },
    { name: 'Tax & GST Litigation, Advisory and Dispute Resolution', url: 'https://ssgacas.com/services/taxation' },
    { name: 'Income Tax Litigation', url: 'https://ssgacas.com/services/taxation/income-tax-litigation' },
]

export const metadata = {
    title: serviceData.metaTitle,
    description: serviceData.metaDescription,
    keywords: ["Income Tax Litigation", "Tax Appeals", "CIT(A)", "ITAT", "Tax Dispute Resolution", "High Court", "Supreme Court", "Income-tax Act, 2025"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/taxation/income-tax-litigation", siteName: "SSGA CAs", title: serviceData.metaTitle, description: serviceData.metaDescription, images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: serviceData.metaTitle, description: serviceData.metaDescription, images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function IncomeTaxLitigationPage() {
    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            <ServiceSchema service={serviceData} category={serviceData.category} />
            <WebPageSchema
                name={`${serviceData.name} | SSGA CAs`}
                description={serviceData.metaDescription}
                url="https://ssgacas.com/services/taxation/income-tax-litigation"
                image="https://ssgacas.com/assets/images/services/Income tax litigation.png"
                author="SSGA CAs"
            />
            <FAQSchema faqs={faqs} />
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Income Tax Litigation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">{serviceData.h1}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Expert representation and advisory in income tax disputes at every stage — from assessment to appellate levels.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Income Tax Litigation"
                        mainTitle="Income Tax Litigation"
                        mainDescription="At SSGA CAs, we provide expert representation and advisory services in all matters relating to Income Tax Litigation. Our experienced team assists clients in managing disputes with tax authorities at every stage — from assessment to appellate levels — ensuring compliance, clarity, and effective resolution."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Drafting and filing of appeals before CIT(A), ITAT, High Court, and Supreme Court",
                            "Representation during assessment and reassessment proceedings",
                            "Handling of penalty and prosecution matters under the Income Tax Act",
                            "Advisory on complex tax issues and interpretation of provisions",
                            "Assistance in advance ruling and settlement commission matters",
                        ]}
                        whyChoose={[
                            "Experienced tax professionals with deep litigation expertise",
                            "Strong representation backed by research-driven strategies",
                            "End-to-end support — from filing to final resolution",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Resolve Tax Disputes with Confidence"
                        ctaSubtitle="With our litigation support, businesses and individuals can confidently address disputes, minimize exposure to tax risks, and safeguard their financial interests."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Tax & GST Litigation, Advisory and Dispute Resolution"
                        currentSlug="income-tax-litigation"
                        currentCategoryHref="/services/taxation"
                    />
                </div>
            </Layout>
        </>
    )
}