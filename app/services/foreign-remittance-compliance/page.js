import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Foreign Remittance Compliance | SSGA CAs",
    description: "FEMA/RBI compliant foreign remittance — Form 15CA/15CB certification, TDS verification, LRS transactions, documentation support, DTAA tax optimization.",
    keywords: ["Foreign Remittance", "Form 15CA", "Form 15CB", "LRS", "FEMA Compliance", "RBI Guidelines", "TDS on Remittance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/foreign-remittance-compliance", siteName: "SSGA CAs", title: "Foreign Remittance Compliance | SSGA CAs", description: "Ensure compliant, seamless, and tax-efficient foreign remittances.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Foreign Remittance Compliance | SSGA CAs", description: "Ensure compliant, seamless, and tax-efficient foreign remittances.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("foreign-remittance-compliance")
const relatedCategories = getRelatedCategories("/services/nri-services")

const faqs = [
    { id: 1, question: "What is Form 15CA/15CB?", answer: "Form 15CA is a declaration by the remitter, and Form 15CB is a CA certificate certifying tax compliance for foreign remittances." },
    { id: 2, question: "What is LRS?", answer: "Liberalized Remittance Scheme allows resident individuals to remit up to USD 250,000 per financial year for permitted transactions." },
    { id: 3, question: "Do you verify TDS on foreign payments?", answer: "Yes, we verify TDS applicability and rates on payments to non-residents." },
    { id: 4, question: "Can you help with DTAA benefits for remittances?", answer: "Yes, we analyze DTAA benefits to optimize withholding tax before remittance." },
]

export default function ForeignRemittanceCompliancePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Foreign Remittance Compliance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Foreign Remittance Compliance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Compliant, seamless, and tax-efficient cross-border transactions under FEMA/RBI regulations.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Foreign Remittance Compliance"
                        mainTitle="Foreign Remittance Compliance"
                        mainDescription="Every remittance from India is strictly regulated under FEMA and monitored by RBI. At SSGA CAs, we ensure your foreign remittances are compliant, seamless, and tax-efficient."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Form 15CA & 15CB Certification – Tax clearance certificates for remittances",
                            "Verification of TDS applicability on foreign payments",
                            "Advisory on FEMA & RBI guidelines for outward remittances",
                            "Assistance with Liberalized Remittance Scheme (LRS) transactions",
                            "End-to-end documentation support to avoid banking hurdles",
                            "Tax optimization by analyzing DTAA benefits before remittance",
                        ]}
                        whyChoose={[
                            "Team of CAs, CS, and FEMA experts with cross-border experience",
                            "Quick certification turnaround for urgent transactions",
                            "Error-free documentation to ensure smooth bank processing",
                            "Comprehensive compliance advisory for individuals and corporates",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Ensure Compliant Cross-Border Transfers"
                        ctaSubtitle="Quick certification turnaround, error-free documentation, and comprehensive compliance advisory for your foreign remittances."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="NRI Services"
                    
                        currentSlug="foreign-remittance-compliance"
                        currentCategoryHref="/services/nri-services"/>
                </div>
            </Layout>
        </>
    )
}