
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Foreign Investment Compliance | SSGA CAs",
    description: "Expert advisory on foreign investment compliance - FEMA/RBI regulations, FDI policy, approvals & filings, transaction structuring, audit support for cross-border investments.",
    keywords: ["Foreign Investment Compliance", "FEMA Compliance", "RBI Regulations", "FDI Policy", "Cross-Border Investment", "Regulatory Approvals"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/international-taxation/foreign-investment-compliance", siteName: "SSGA CAs", title: "Foreign Investment Compliance | SSGA CAs", description: "Expert advisory on foreign investment compliance for cross-border transactions.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Foreign Investment Compliance | SSGA CAs", description: "Expert advisory on foreign investment compliance for cross-border transactions.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Cross-Border Taxation", href: "/services/international-taxation/cross-border-taxation" },
    { name: "Transfer Pricing", href: "/services/international-taxation/transfer-pricing" },
    { name: "DTAA Advisory", href: "/services/international-taxation/dtaa" },
    { name: "Expat Taxation", href: "/services/international-taxation/expat-taxation" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What is foreign investment compliance?", answer: "Foreign investment compliance involves adhering to FEMA regulations, RBI guidelines, FDI policy, sectoral caps, approval routes, reporting requirements, and other regulatory frameworks governing cross-border investments into and from India." },
    { id: 2, question: "What are the two routes for FDI in India?", answer: "FDI in India is permitted under two routes: Automatic Route (no prior approval needed, subject to sectoral caps and conditions) and Government Route (prior approval required from concerned ministry/department)." },
    { id: 3, question: "What compliance services do you provide?", answer: "We provide advisory on FEMA/RBI compliance, FDI policy guidance, assistance with approvals and filings (FC-GPR, FC-TRS, FLA Return, etc.), transaction structuring, and audit/regulatory inspection support." },
    { id: 4, question: "What is FC-GPR filing?", answer: "FC-GPR (Foreign Currency-Gross Provisional Return) is a mandatory filing with RBI within 30 days of share allotment to foreign investors, reporting details of foreign investment received." },
    { id: 5, question: "What is the FLA Return?", answer: "FLA (Foreign Liabilities and Assets) Return is an annual filing with RBI by Indian companies that have received FDI or made overseas investments, reporting their foreign liabilities and assets position." },
    { id: 6, question: "Do you handle downstream investment compliance?", answer: "Yes, we advise on compliance for downstream investments (investments by Indian companies that have foreign investment), including indirect foreign investment calculations and reporting." },
    { id: 7, question: "What are the penalties for non-compliance?", answer: "FEMA violations can attract penalties up to 3x the contravention amount, compounding proceedings, and in severe cases, prosecution. Timely compliance is critical." },
    { id: 8, question: "Can you assist with sector-specific FDI conditions?", answer: "Yes, we have expertise across sectors with specific FDI conditions - defense, telecom, insurance, banking, pharmaceuticals, retail, e-commerce, and more." },
]

export default function ForeignInvestmentCompliancePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Foreign Investment Compliance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Foreign Investment Compliance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Ensure smooth cross-border investments with full regulatory compliance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Foreign Investment Compliance"
                        mainTitle="Foreign Investment Compliance"
                        mainDescription="We provide expert advisory on Foreign Investment Compliance to help businesses and investors adhere to Indian regulations while making cross-border investments. Our services ensure smooth operations and full compliance with regulatory requirements."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Advisory on compliance with FEMA and RBI regulations",
                            "Guidance on FDI policy requirements for various sectors",
                            "Assistance with approvals, filings, and reporting for foreign investments",
                            "Structuring transactions to meet regulatory standards and minimize risk",
                            "Support during audits and regulatory inspections",
                        ]}
                        whyChoose={[
                            "Experienced professionals with in-depth knowledge of foreign investment laws",
                            "Practical solutions for smooth and compliant investment operations",
                            "End-to-end support from planning and structuring to reporting and compliance",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Invest Across Borders with Confidence"
                        ctaSubtitle="With our Foreign Investment Compliance services, businesses and investors can confidently manage cross-border transactions while ensuring full regulatory compliance."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Taxation Services"
                        currentSlug="foreign-investment-compliance"
                        currentCategoryHref="/services/international-taxation"
                    />
                </div>
            </Layout>
        </>
    )
}