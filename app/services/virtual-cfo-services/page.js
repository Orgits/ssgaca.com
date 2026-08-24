import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Virtual CFO Services | SSGA CAs",
    description: "Strategic Virtual CFO — financial planning & budgeting, cash flow management, accounting oversight, investor relations & fundraising, management reporting, risk management, tax & regulatory advisory.",
    keywords: ["Virtual CFO", "Fractional CFO", "Financial Planning", "Cash Flow Management", "Investor Relations", "Fundraising Support", "Management Reporting"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/virtual-cfo-services", siteName: "SSGA CAs", title: "Virtual CFO Services | SSGA CAs", description: "Strategic financial leadership without the cost of a full-time CFO.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Virtual CFO Services | SSGA CAs", description: "Strategic financial leadership without the cost of a full-time CFO.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("virtual-cfo-services")
const relatedCategories = getRelatedCategories("/services/accounting-finance")

const faqs = [
    { id: 1, question: "What is a Virtual CFO?", answer: "A Virtual CFO provides strategic financial leadership on a part-time or project basis, without the cost of a full-time hire." },
    { id: 2, question: "What services does a Virtual CFO provide?", answer: "Financial planning & budgeting, cash flow management, accounting oversight, investor relations & fundraising support, management reporting, risk management, and tax & regulatory advisory." },
    { id: 3, question: "Who needs Virtual CFO services?", answer: "Startups, SMEs, and growing businesses that need strategic financial expertise but cannot afford a full-time CFO." },
    { id: 4, question: "Are engagement models flexible?", answer: "Yes, we offer customizable engagement models based on your business needs." },
]

export default function VirtualCFOServicesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Virtual CFO Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Virtual CFO Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Strategic financial leadership without the cost of a full-time CFO.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Virtual CFO Services"
                        mainTitle="Virtual CFO Services"
                        mainDescription="In today's competitive business environment, financial expertise is crucial for growth — but not every organization can afford a full-time CFO. At SSGA CAs, we offer Virtual CFO Services that bring you the strategic insights of an experienced CFO without the cost of hiring in-house. We act as your trusted financial partner, helping you manage, monitor, and grow your business with confidence."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Financial Planning & Budgeting – Strategic planning to optimize resources and achieve growth targets",
                            "Cash Flow & Working Capital Management – Ensuring liquidity and efficiency",
                            "Accounting & Compliance Oversight – Review of accounts, compliance monitoring, and internal controls",
                            "Investor Relations & Fundraising Support – Assistance with pitch decks, financial modeling, and due diligence",
                            "Management Reporting – Monthly/quarterly MIS, dashboards, and performance reviews",
                            "Risk Management & Governance – Identifying financial risks and implementing safeguards",
                            "Tax & Regulatory Advisory – Ensuring compliance with Income Tax, GST, and FEMA regulations",
                        ]}
                        whyChoose={[
                            "Experienced team of CAs, CS, and financial strategists",
                            "Customizable engagement models based on your business needs",
                            "Hands-on support for startups, SMEs, and family businesses",
                            "Focus on both compliance and long-term strategy",
                            "Proven expertise in multi-sector industries",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Strategic Financial Leadership Without the Overhead"
                        ctaSubtitle="Access high-level financial expertise at a fraction of the cost. Hands-on support for startups, SMEs, and family businesses."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Accounting & Finance Services"
                    
                        currentSlug="virtual-cfo-services"
                        currentCategoryHref="/services/accounting-finance"/>
                </div>
            </Layout>
        </>
    )
}