
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Income Tax Litigation Services | SSGA CAs",
    description: "Expert representation in income tax litigation at all levels - CIT(A), ITAT, High Court, Supreme Court. Assessment proceedings, penalty matters, advance rulings, and settlement commission.",
    keywords: ["Income Tax Litigation", "Tax Appeals", "CIT(A)", "ITAT", "Tax Dispute Resolution", "High Court", "Supreme Court"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/taxation/income-tax-litigation", siteName: "SSGA CAs", title: "Income Tax Litigation Services | SSGA CAs", description: "Expert representation in income tax litigation at all appellate levels.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Income Tax Litigation Services | SSGA CAs", description: "Expert representation in income tax litigation at all appellate levels.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Corporate Tax Filing", href: "/services/taxation/corporate-tax-filing" },
    { name: "Corporate Law Disputes", href: "/services/taxation/corporate-law-disputes" },
    { name: "Personal Tax Filing", href: "/services/taxation/personal-tax-filing" },
]

const relatedCategories = [
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img1.png" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img2.png" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.png" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.png" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.png" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.png" },
]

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

export default function IncomeTaxLitigationPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Income Tax Litigation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Income Tax Litigation</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Expert representation and advisory in income tax disputes at every stage — from assessment to appellate levels.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Income Tax Litigation"
                        mainTitle="Income Tax Litigation"
                        mainDescription="We provide expert representation and advisory services in all matters relating to Income Tax Litigation. Our experienced team assists clients in managing disputes with tax authorities at every stage — from assessment to appellate levels — ensuring compliance, clarity, and effective resolution."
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
                        categoryTitle="Taxation & Litigation Services"
                    />
                </div>
            </Layout>
        </>
    )
}