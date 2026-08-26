import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Business Restructuring Services | SSGA CAs",
    description: "Strategic advisory and execution support for Business Restructuring — mergers, demergers, amalgamations, acquisitions, capital restructuring, entity conversion, debt restructuring.",
    keywords: ["Business Restructuring", "Mergers", "Demergers", "Amalgamations", "Acquisitions", "Capital Restructuring", "NCLT"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/business-restructuring", siteName: "SSGA CAs", title: "Business Restructuring Services | SSGA CAs", description: "Strategic advisory and execution support for business restructuring.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Business Restructuring Services | SSGA CAs", description: "Strategic advisory and execution support for business restructuring.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("business-restructuring")
const relatedCategories = getRelatedCategories("/services/corporate-compliance")

const faqs = [
    { id: 1, question: "What types of restructuring do you handle?", answer: "Mergers, demergers, amalgamations, acquisitions, capital restructuring, entity conversion, and debt restructuring." },
    { id: 2, question: "Do you handle NCLT proceedings?", answer: "Yes, we assist with regulatory approvals from NCLT, ROC, SEBI, RBI, and other authorities." },
    { id: 3, question: "What is capital restructuring?", answer: "Reduction or reorganization of share capital to optimize the capital structure." },
    { id: 4, question: "Can you help with cross-border restructuring?", answer: "Yes, we handle cross-border mergers and acquisitions with regulatory compliance." },
]

export default function BusinessRestructuringPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Business Restructuring">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Business Restructuring</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Realign operations, structure, and ownership for efficiency, compliance, and growth.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Business Restructuring"
                        mainTitle="Business Restructuring"
                        mainDescription="At SSGA CAs, we provide strategic advisory and execution support for Business Restructuring, helping companies realign their operations, structure, and ownership to achieve efficiency, compliance, and growth. Our focus is to deliver solutions that enhance business value while ensuring regulatory adherence."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Mergers, demergers, and amalgamations",
                            "Acquisition structuring and buyouts",
                            "Capital restructuring, including reduction or reorganization of share capital",
                            "Conversion of business entities (e.g., partnership to LLP, private to public company)",
                            "Advisory on corporate debt restructuring and revival schemes",
                            "Assistance with regulatory approvals from NCLT, ROC, SEBI, RBI, and other authorities",
                        ]}
                        whyChoose={[
                            "Experienced professionals with multidisciplinary expertise in tax, legal, and finance",
                            "Comprehensive solutions tailored to client needs and industry requirements",
                            "End-to-end support from planning and structuring to regulatory compliance and execution",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Strengthen Governance & Position for Growth"
                        ctaSubtitle="With our Business Restructuring services, organizations can strengthen governance, improve operational efficiency, and position themselves for long-term sustainable growth."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate Compliance Services"
                    
                        currentSlug="business-restructuring"
                        currentCategoryHref="/services/corporate-compliance"/>
                </div>
            </Layout>
        </>
    )
}