import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Transfer Pricing Services | SSGA CAs",
    description: "Comprehensive Transfer Pricing services to ensure compliance with international and domestic regulations while optimizing tax efficiency. Arm's length pricing, documentation, benchmarking, and dispute resolution.",
    keywords: ["Transfer Pricing", "Arm's Length Pricing", "Transfer Pricing Documentation", "Benchmarking", "Safe Harbor", "Tax Authorities"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/transfer-pricing", siteName: "SSGA CAs", title: "Transfer Pricing Services | SSGA CAs", description: "Comprehensive Transfer Pricing services for compliance and tax efficiency.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Transfer Pricing Services | SSGA CAs", description: "Comprehensive Transfer Pricing services for compliance and tax efficiency.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("transfer-pricing")
const relatedCategories = getRelatedCategories("/services/international-taxation")

const faqs = [
    { id: 1, question: "What is transfer pricing?", answer: "Transfer pricing refers to the pricing of transactions between related parties. It ensures transactions are at arm's length, as if between independent parties." },
    { id: 2, question: "What documentation is required?", answer: "We prepare and maintain transfer pricing documentation, master file, and country-by-country reporting to meet statutory requirements." },
    { id: 3, question: "What is arm's length pricing?", answer: "Arm's length pricing is the price that would be charged between independent parties in comparable circumstances." },
    { id: 4, question: "Do you handle transfer pricing audits?", answer: "Yes, we represent clients before tax authorities during transfer pricing audits, adjustments, and litigation." },
    { id: 5, question: "What are safe harbor rules?", answer: "Safe harbor provisions simplify compliance and reduce litigation risk for eligible transactions." },
]

export default function TransferPricingPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Transfer Pricing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Transfer Pricing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Ensure compliance with arm's length principles for cross-border and related-party transactions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Transfer Pricing"
                        mainTitle="Transfer Pricing"
                        mainDescription="At SSGA CAs, we provide comprehensive Transfer Pricing services to ensure compliance with international and domestic regulations while optimizing tax efficiency. Our team helps businesses structure cross-border transactions and documentation in line with arm's length principles."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Determination of arm's length pricing for related-party transactions",
                            "Preparation and maintenance of transfer pricing documentation",
                            "Benchmarking analysis and industry comparisons",
                            "Advisory on safe harbor rules and dispute resolution",
                            "Representation before tax authorities during transfer pricing audits",
                        ]}
                        whyChoose={[
                            "Experienced team with expertise in domestic and international transfer pricing regulations",
                            "Methodical and research-driven approach to minimize compliance risks",
                            "Practical solutions that align with your business strategy and financial objectives",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Ensure Transfer Pricing Compliance & Tax Efficiency"
                        ctaSubtitle="With our Transfer Pricing services, businesses can ensure compliance, mitigate transfer pricing risks, and support transparent cross-border operations."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Taxation Services"
                    
                        currentSlug="transfer-pricing"
                        currentCategoryHref="/services/international-taxation"/>
                </div>
            </Layout>
        </>
    )
}