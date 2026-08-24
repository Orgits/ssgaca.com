import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "ROC Compliances Services | SSGA CAs",
    description: "Complete support for ROC (Registrar of Companies) Compliances ensuring full compliance with Companies Act, 2013 and LLP Act. Annual returns, statutory registers, event-based filings.",
    keywords: ["ROC Compliance", "Annual Returns", "AOC-4", "MGT-7", "Statutory Registers", "Secretarial Audit", "Event-Based Filings"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/roc-compliances", siteName: "SSGA CAs", title: "ROC Compliances Services | SSGA CAs", description: "Complete ROC compliance services for companies and LLPs.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "ROC Compliances Services | SSGA CAs", description: "Complete ROC compliance services for companies and LLPs.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("roc-compliances")
const relatedCategories = getRelatedCategories("/services/corporate-compliance")

const faqs = [
    { id: 1, question: "What are ROC compliances?", answer: "ROC compliances are mandatory filings with the Registrar of Companies under the Companies Act, 2013 and LLP Act." },
    { id: 2, question: "What annual returns are required?", answer: "Companies must file AOC-4 (financial statements) and MGT-7 (annual return). LLPs file Form 11 and Form 8." },
    { id: 3, question: "What are event-based filings?", answer: "Changes in directors, shareholding, registered office, and other structural changes requiring ROC intimation." },
    { id: 4, question: "What happens if filings are delayed?", answer: "Late filings attract additional fees and penalties. Prolonged non-compliance can lead to company strike-off." },
]

export default function ROCCompliancesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="ROC Compliances">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">ROC Compliances</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Stay fully compliant with Companies Act and LLP Act — timely, accurate, error-free filings.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="ROC Compliances"
                        mainTitle="ROC Compliances"
                        mainDescription="At SSGA CAs, we provide complete support for ROC (Registrar of Companies) Compliances, ensuring that your business remains fully compliant with the requirements of the Companies Act, 2013 and LLP Act. Timely and accurate filings not only help avoid penalties but also enhance corporate credibility."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Preparation and filing of annual returns and financial statements (AOC-4, MGT-7, etc.)",
                            "Maintenance of statutory registers and records",
                            "Filing of resolutions, agreements, and event-based compliances (e.g., change of directors, shareholding, registered office)",
                            "Advisory on board meetings, general meetings, and statutory disclosures",
                            "Compliance review and secretarial audit support for companies and LLPs",
                        ]}
                        whyChoose={[
                            "Expert team of Company Secretaries and Chartered Accountants",
                            "Proactive approach to ensure timely filings and error-free compliance",
                            "End-to-end solutions for both annual and event-based compliances",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Focus on Growth While We Manage Compliance"
                        ctaSubtitle="With our ROC Compliance services, businesses can focus on growth while we manage their statutory obligations seamlessly."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate Compliance Services"
                    
                        currentSlug="roc-compliances"
                        currentCategoryHref="/services/corporate-compliance"/>
                </div>
            </Layout>
        </>
    )
}