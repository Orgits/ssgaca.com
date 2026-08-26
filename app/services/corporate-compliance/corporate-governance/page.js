
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Corporate Governance Services | SSGA CAs",
    description: "Corporate governance advisory - Companies Act/SEBI compliance, governance structures & policies, board/committee meetings, internal controls, risk management frameworks, governance audits.",
    keywords: ["Corporate Governance", "Board Governance", "SEBI Compliance", "Risk Management", "Internal Controls", "Governance Audit"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/corporate-compliance/corporate-governance", siteName: "SSGA CAs", title: "Corporate Governance Services | SSGA CAs", description: "Implement strong corporate governance practices for transparency and accountability.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Governance Services | SSGA CAs", description: "Implement strong corporate governance practices for transparency and accountability.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Company Formation", href: "/services/corporate-compliance/company-formation" },
    { name: "LLP Registration", href: "/services/corporate-compliance/llp-registration" },
    { name: "ROC Compliances", href: "/services/corporate-compliance/roc-compliances" },
    { name: "Business Restructuring", href: "/services/corporate-compliance/business-restructuring" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What is corporate governance?", answer: "Corporate governance is the system of rules, practices, and processes by which a company is directed and controlled. It involves balancing the interests of stakeholders including shareholders, management, customers, suppliers, financiers, government, and the community." },
    { id: 2, question: "Why is corporate governance important?", answer: "Strong governance ensures transparency, accountability, ethical decision-making, regulatory compliance, and builds stakeholder trust for long-term sustainability." },
    { id: 3, question: "What governance services do you provide?", answer: "We provide advisory on Companies Act/SEBI compliance, design governance structures and policies, support board/committee meetings, establish internal controls and risk management frameworks, and conduct governance audits." },
    { id: 4, question: "Do you help with SEBI compliance for listed companies?", answer: "Yes, we provide advisory on SEBI (LODR) regulations, corporate governance norms for listed entities, and compliance with listing agreement requirements." },
    { id: 5, question: "Can you help design board committees?", answer: "Yes, we assist in designing and implementing board committees (Audit, Nomination & Remuneration, Stakeholder Relationship, CSR, Risk Management) with proper charters and procedures." },
    { id: 6, question: "What is a governance audit?", answer: "A governance audit is an independent evaluation of an organization's governance practices, structures, and compliance to identify gaps and recommend improvements." },
    { id: 7, question: "Do you serve unlisted companies too?", answer: "Absolutely. Good governance is essential for all companies - private, public, listed, or unlisted. We tailor our services to your size, stage, and regulatory requirements." },
    { id: 8, question: "How do you implement governance frameworks?", answer: "We follow a structured approach: gap analysis, framework design, policy development, implementation support, training, and ongoing monitoring with periodic reviews." },
]

export default function CorporateGovernancePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Corporate Governance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Corporate Governance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Promote transparency, accountability, and ethical decision-making with strong governance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Corporate Governance"
                        mainTitle="Corporate Governance"
                        mainDescription="We help organizations implement strong Corporate Governance practices that promote transparency, accountability, and ethical decision-making. Effective governance not only ensures compliance with regulatory requirements but also builds stakeholder trust and long-term sustainability."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Advisory on compliance with the Companies Act, SEBI, and other regulatory frameworks",
                            "Designing and implementing governance structures, policies, and procedures",
                            "Support in conducting board and committee meetings with proper documentation",
                            "Establishing internal controls and risk management frameworks",
                            "Independent evaluation of governance practices and compliance audits",
                        ]}
                        whyChoose={[
                            "Team of experienced Chartered Accountants, Company Secretaries, and CPAs",
                            "Practical governance solutions tailored to business needs",
                            "Focus on improving transparency, efficiency, and accountability",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Build Trust Through Strong Governance"
                        ctaSubtitle="With our Corporate Governance services, companies can enhance decision-making, improve investor confidence, and ensure sustainable business growth."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate Compliance Services"
                        currentSlug="corporate-governance"
                        currentCategoryHref="/services/corporate-compliance"
                    />
                </div>
            </Layout>
        </>
    )
}