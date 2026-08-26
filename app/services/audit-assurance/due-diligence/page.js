
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Due Diligence Services | SSGA CAs",
    description: "Comprehensive due diligence services for mergers, acquisitions, and strategic investments. Financial, tax, legal, operational due diligence and risk assessment.",
    keywords: ["Due Diligence", "M&A Due Diligence", "Financial Due Diligence", "Tax Due Diligence", "Investment Analysis"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/audit-assurance/due-diligence", siteName: "SSGA CAs", title: "Due Diligence Services | SSGA CAs", description: "Comprehensive due diligence services for mergers, acquisitions, and strategic investments.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Due Diligence Services | SSGA CAs", description: "Comprehensive due diligence services for mergers, acquisitions, and strategic investments.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Statutory Audit", href: "/services/audit-assurance/statutory-audit" },
    { name: "Internal Audit", href: "/services/audit-assurance/internal-audit" },
    { name: "Forensic Audit", href: "/services/audit-assurance/forensic-audit" },
    { name: "Risk Assessment", href: "/services/audit-assurance/risk-assessment" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What is due diligence?", answer: "Due diligence is a comprehensive investigation and analysis of a business or investment opportunity to verify facts, assess risks, and validate assumptions before making a decision." },
    { id: 2, question: "What types of due diligence do you offer?", answer: "We offer financial due diligence, tax due diligence, legal & compliance review, operational due diligence, and risk assessment tailored to your transaction requirements." },
    { id: 3, question: "When is due diligence needed?", answer: "Due diligence is essential for mergers, acquisitions, joint ventures, strategic investments, private equity deals, and any significant business transaction." },
    { id: 4, question: "What does financial due diligence cover?", answer: "Review of financial statements, cash flows, accounting practices, revenue recognition, working capital, debt, and quality of earnings analysis." },
    { id: 5, question: "How long does due diligence take?", answer: "Typically 4-8 weeks depending on deal complexity, data availability, and scope. We provide a detailed timeline during engagement planning." },
    { id: 6, question: "Do you provide a red flag report?", answer: "Yes, our deliverables include identification of red flags, potential deal-breakers, and risk areas with quantified impact assessments." },
    { id: 7, question: "Can you assist with post-deal integration?", answer: "While our primary focus is pre-deal due diligence, we can provide advisory on integration planning and post-acquisition compliance based on findings." },
    { id: 8, question: "Is the process confidential?", answer: "Absolutely. We maintain strict confidentiality with secure data rooms, NDAs, and controlled access throughout the engagement." },
]

export default function DueDiligencePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Due Diligence">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Due Diligence Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Comprehensive due diligence for informed decision-making in mergers, acquisitions, and strategic investments.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Due Diligence"
                        mainTitle="Due Diligence"
                        mainDescription="We offer comprehensive Due Diligence services to help investors, acquirers, and business partners make informed decisions with confidence. Whether it's a merger, acquisition, joint venture, or strategic investment, our due diligence process ensures transparency, accuracy, and risk mitigation."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Financial Due Diligence: Review of financial statements, cash flows, and accounting practices",
                            "Tax Due Diligence: Verification of tax compliance, liabilities, and potential exposures",
                            "Legal & Compliance Review: Examination of statutory records, regulatory filings, and corporate governance practices",
                            "Operational Due Diligence: Assessment of processes, systems, and internal controls",
                            "Risk Assessment: Identification of red flags and potential deal-breakers",
                        ]}
                        whyChoose={[
                            "Independent and unbiased reporting for clear decision-making",
                            "Detailed analysis tailored to your transaction requirements",
                            "Expert guidance to negotiate better deals and minimize risks",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Make Informed Investment Decisions"
                        ctaSubtitle="Our due diligence services empower clients with the right insights, enabling them to safeguard investments and achieve long-term success."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Audit & Assurance Services"
                        currentSlug="due-diligence"
                        currentCategoryHref="/services/audit-assurance"
                    />
                </div>
            </Layout>
        </>
    )
}