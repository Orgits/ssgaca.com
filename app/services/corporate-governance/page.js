import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Corporate Governance Services | SSGA CAs",
    description: "Implement strong Corporate Governance practices promoting transparency, accountability, and ethical decision-making. Companies Act, SEBI compliance, board governance, internal controls.",
    keywords: ["Corporate Governance", "Board Governance", "SEBI Compliance", "Internal Controls", "Risk Management", "Governance Audit"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/corporate-governance", siteName: "SSGA CAs", title: "Corporate Governance Services | SSGA CAs", description: "Implement strong corporate governance practices for transparency and accountability.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Governance Services | SSGA CAs", description: "Implement strong corporate governance practices for transparency and accountability.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("corporate-governance")
const relatedCategories = getRelatedCategories("/services/corporate-compliance")

const faqs = [
    { id: 1, question: "What is corporate governance?", answer: "Corporate governance is the system of rules, practices, and processes by which a company is directed and controlled." },
    { id: 2, question: "What governance services do you provide?", answer: "Advisory on Companies Act/SEBI compliance, designing governance structures and policies, board/committee meeting support, internal controls, and governance audits." },
    { id: 3, question: "Why is corporate governance important?", answer: "It ensures compliance, builds stakeholder trust, improves decision-making, and ensures long-term sustainability." },
    { id: 4, question: "Do you serve unlisted companies?", answer: "Yes, we tailor governance solutions for both listed and unlisted companies based on their size and requirements." },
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
                        mainDescription="At SSGA CAs, we help organizations implement strong Corporate Governance practices that promote transparency, accountability, and ethical decision-making. Effective governance not only ensures compliance with regulatory requirements but also builds stakeholder trust and long-term sustainability."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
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
                        currentCategoryHref="/services/corporate-compliance"/>
                </div>
            </Layout>
        </>
    )
}