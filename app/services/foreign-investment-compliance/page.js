import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Foreign Investment Compliance | SSGA CAs",
    description: "Expert advisory on Foreign Investment Compliance to help businesses and investors adhere to Indian regulations while making cross-border investments. FEMA, RBI, FDI policy compliance.",
    keywords: ["Foreign Investment Compliance", "FEMA Compliance", "RBI Regulations", "FDI Policy", "Cross-Border Investment", "Regulatory Approvals"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/foreign-investment-compliance", siteName: "SSGA CAs", title: "Foreign Investment Compliance | SSGA CAs", description: "Expert foreign investment compliance for cross-border transactions.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Foreign Investment Compliance | SSGA CAs", description: "Expert foreign investment compliance for cross-border transactions.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("foreign-investment-compliance")
const relatedCategories = getRelatedCategories("/services/international-taxation")

const faqs = [
    { id: 1, question: "What is foreign investment compliance?", answer: "It involves adhering to FEMA, RBI regulations, FDI policy, sectoral caps, and reporting requirements for cross-border investments." },
    { id: 2, question: "What approvals are needed for FDI?", answer: "We assist with approvals, filings, and reporting including FC-GPR, FC-TRS, and annual returns for foreign investments." },
    { id: 3, question: "Do you handle ODI compliance?", answer: "Yes, we advise on Overseas Direct Investment compliance for Indian entities investing abroad." },
    { id: 4, question: "What are the penalties for non-compliance?", answer: "Non-compliance can lead to penalties under FEMA, compounding proceedings, and regulatory action." },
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
                        mainDescription="At SSGA CAs, we provide expert advisory on Foreign Investment Compliance to help businesses and investors adhere to Indian regulations while making cross-border investments. Our services ensure smooth operations and full compliance with regulatory requirements."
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
                        currentCategoryHref="/services/international-taxation"/>
                </div>
            </Layout>
        </>
    )
}