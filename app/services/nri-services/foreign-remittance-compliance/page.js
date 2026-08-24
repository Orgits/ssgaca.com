
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Foreign Remittance Compliance | SSGA CAs",
    description: "FEMA/RBI compliant foreign remittance - Form 15CA/15CB certification, TDS verification, LRS transactions, documentation support, DTAA tax optimization for cross-border transfers.",
    keywords: ["Foreign Remittance", "Form 15CA", "Form 15CB", "LRS", "FEMA Compliance", "RBI Guidelines", "TDS on Remittance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/nri-services/foreign-remittance-compliance", siteName: "SSGA CAs", title: "Foreign Remittance Compliance | SSGA CAs", description: "Ensure compliant, seamless, and tax-efficient foreign remittances.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Foreign Remittance Compliance | SSGA CAs", description: "Ensure compliant, seamless, and tax-efficient foreign remittances.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "NRI Tax Filing", href: "/services/nri-services/nri-tax-filing" },
    { name: "Property Taxation for NRIs", href: "/services/nri-services/property-taxation-nri" },
]

const relatedCategories = [
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img1.png" },
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img2.png" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img3.png" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.png" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img1.png" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img2.png" },
]

const faqs = [
    { id: 1, question: "What is Form 15CA/15CB?", answer: "Form 15CA is a declaration by the remitter for foreign remittances, and Form 15CB is a certificate from a Chartered Accountant certifying tax compliance. Both are required for most outward remittances under RBI guidelines." },
    { id: 2, question: "When is Form 15CA/15CB required?", answer: "Required for remittances exceeding ₹5 lakh per transaction or in aggregate during the financial year, and for all remittances chargeable to tax in India. Certain exemptions apply for specific purposes." },
    { id: 3, question: "What is LRS?", answer: "Liberalized Remittance Scheme (LRS) allows resident individuals to remit up to USD 250,000 per financial year for permitted current/capital account transactions without prior RBI approval." },
    { id: 4, question: "Do you verify TDS on remittances?", answer: "Yes, we verify TDS applicability, rates, and compliance for all foreign payments including interest, royalties, technical fees, and other taxable payments to non-residents." },
    { id: 5, question: "Can you help with DTAA benefits for remittances?", answer: "Yes, we analyze applicable DTAA provisions to optimize withholding tax rates and claim treaty benefits before remittance, reducing tax leakage on cross-border payments." },
    { id: 6, question: "What documentation do you provide?", answer: "We provide end-to-end documentation including Form 15CA/15CB, TDS computations, DTAA benefit analysis, RBI reporting support, and bank documentation for smooth processing." },
    { id: 7, question: "How quickly can you certify?", answer: "We offer quick certification turnaround for urgent transactions, typically within 1-2 business days after receiving complete documentation." },
    { id: 8, question: "Do you serve both individuals and corporates?", answer: "Yes, we provide foreign remittance compliance services for individuals (LRS, gift, maintenance, education, medical) and corporates (imports, royalties, technical fees, dividends, ECB, ODI)." },
]

export default function ForeignRemittanceCompliancePage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Foreign Remittance Compliance">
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
                        mainDescription="Every remittance from India is strictly regulated under FEMA and monitored by RBI. We ensure your foreign remittances are compliant, seamless, and tax-efficient."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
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
                    />
                </div>
            </Layout>
        </>
    )
}