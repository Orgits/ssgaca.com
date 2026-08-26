
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "DTAA Advisory Services | SSGA CAs",
    description: "Specialized advisory on Double Taxation Avoidance Agreements - DTAA applicability, tax relief claims, withholding tax guidance, foreign tax credit, and cross-border transaction structuring.",
    keywords: ["DTAA Advisory", "Double Taxation Avoidance", "Tax Treaty", "Foreign Tax Credit", "Withholding Tax", "Cross-Border Tax"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/international-taxation/dtaa", siteName: "SSGA CAs", title: "DTAA Advisory Services | SSGA CAs", description: "Specialized advisory on Double Taxation Avoidance Agreements.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "DTAA Advisory Services | SSGA CAs", description: "Specialized advisory on Double Taxation Avoidance Agreements.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Cross-Border Taxation", href: "/services/international-taxation/cross-border-taxation" },
    { name: "Transfer Pricing", href: "/services/international-taxation/transfer-pricing" },
    { name: "Expat Taxation", href: "/services/international-taxation/expat-taxation" },
    { name: "Foreign Investment Compliance", href: "/services/international-taxation/foreign-investment-compliance" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What is a DTAA?", answer: "A Double Taxation Avoidance Agreement (DTAA) is a treaty between two countries to prevent the same income from being taxed in both countries. It provides mechanisms for tax relief through exemption or credit methods." },
    { id: 2, question: "How many DTAAs does India have?", answer: "India has signed DTAAs with over 90 countries, covering most major trading and investment partners. Each treaty has specific provisions for different types of income." },
    { id: 3, question: "What DTAA services do you provide?", answer: "We provide advisory on DTAA applicability, assistance in claiming tax relief/exemptions, withholding tax guidance, foreign tax credit claims, dispute representation, and transaction structuring for tax efficiency." },
    { id: 4, question: "How do you claim DTAA benefits?", answer: "To claim DTAA benefits, you typically need a Tax Residency Certificate (TRC) from the foreign country, Form 10F, and other prescribed documents. We handle the complete documentation and filing process." },
    { id: 5, question: "What is the difference between exemption and credit method?", answer: "Under the exemption method, income is taxed only in one country. Under the credit method, income is taxed in both countries, but the country of residence gives credit for tax paid in the source country." },
    { id: 6, question: "Can DTAAs reduce withholding tax on payments?", answer: "Yes, DTAAs typically provide reduced withholding tax rates on dividends, interest, royalties, and technical service fees compared to domestic rates." },
    { id: 7, question: "Do you handle DTAA disputes?", answer: "Yes, we represent clients in DTAA-related disputes, including Mutual Agreement Procedure (MAP) applications, advance rulings, and appellate proceedings." },
    { id: 8, question: "How do you stay updated on DTAA changes?", answer: "Our team continuously monitors treaty amendments, protocols, MLI (Multilateral Instrument) modifications, judicial precedents, and CBDT notifications to provide current advice." },
]

export default function DTAAPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="DTAA Advisory">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">DTAA Advisory</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Avoid double taxation on cross-border income with expert DTAA advisory and compliance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="DTAA Advisory"
                        mainTitle="DTAA (Double Taxation Avoidance Agreement)"
                        mainDescription="We provide specialized advisory on DTAA to help businesses and individuals avoid being taxed twice on the same income in different countries. Our services ensure compliance with international tax treaties while optimizing tax liability."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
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
                        currentCategoryHref="/services/international-taxation"
                    />
                </div>
            </Layout>
        </>
    )
}