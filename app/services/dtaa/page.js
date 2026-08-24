import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "DTAA Advisory Services | SSGA CAs",
    description: "Specialized advisory on Double Taxation Avoidance Agreements to help businesses and individuals avoid being taxed twice on the same income in different countries.",
    keywords: ["DTAA", "Double Taxation Avoidance", "Tax Treaties", "Withholding Tax", "Foreign Tax Credit", "Cross-Border Tax"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/dtaa", siteName: "SSGA CAs", title: "DTAA Advisory Services | SSGA CAs", description: "Specialized DTAA advisory for cross-border tax optimization.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "DTAA Advisory Services | SSGA CAs", description: "Specialized DTAA advisory for cross-border tax optimization.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("dtaa")
const relatedCategories = getRelatedCategories("/services/international-taxation")

const faqs = [
    { id: 1, question: "What is DTAA?", answer: "DTAA (Double Taxation Avoidance Agreement) is a treaty between two countries to avoid taxing the same income twice." },
    { id: 2, question: "How does DTAA benefit businesses?", answer: "DTAA provides tax relief, exemptions, reduced withholding tax rates, and foreign tax credits for cross-border income." },
    { id: 3, question: "What DTAA services do you provide?", answer: "Advisory on applicability, assistance in claiming tax relief, guidance on withholding tax and foreign tax credit, representation before tax authorities, and structuring for tax efficiency." },
    { id: 4, question: "Can you help with DTAA disputes?", answer: "Yes, we represent clients before tax authorities for DTAA-related disputes." },
]

export default function DTAAPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="DTAA">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">DTAA (Double Taxation Avoidance Agreement)</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Avoid double taxation on cross-border income with expert DTAA advisory and compliance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="DTAA"
                        mainTitle="DTAA (Double Taxation Avoidance Agreement)"
                        mainDescription="At SSGA CAs, we provide specialized advisory on DTAA to help businesses and individuals avoid being taxed twice on the same income in different countries. Our services ensure compliance with international tax treaties while optimizing tax liability."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Advisory on applicability of DTAA provisions for cross-border income",
                            "Assistance in claiming tax relief and exemptions under DTAA",
                            "Guidance on withholding tax and foreign tax credit",
                            "Representation before tax authorities for DTAA-related disputes",
                            "Structuring international transactions to ensure tax efficiency",
                        ]}
                        whyChoose={[
                            "Expert team with deep knowledge of international tax laws and treaties",
                            "Practical solutions to maximize tax savings and compliance",
                            "Support throughout the entire DTAA compliance process",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Optimize Cross-Border Tax with DTAA Expertise"
                        ctaSubtitle="By leveraging our DTAA expertise, clients can confidently manage cross-border taxation, reduce their tax burden, and ensure full legal compliance."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Taxation Services"
                    
                        currentSlug="dtaa"
                        currentCategoryHref="/services/international-taxation"/>
                </div>
            </Layout>
        </>
    )
}