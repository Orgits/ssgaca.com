
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Property Taxation for NRIs | SSGA CAs",
    description: "NRI property tax services - rental income computation, capital gains (STCG/LTCG), Section 54/54EC/54F reinvestment, repatriation with Form 15CA/15CB, DTAA benefits.",
    keywords: ["NRI Property Tax", "Rental Income", "Capital Gains", "Section 54", "Section 54EC", "Repatriation", "Form 15CA", "Form 15CB"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/nri-services/property-taxation-nri", siteName: "SSGA CAs", title: "Property Taxation for NRIs | SSGA CAs", description: "Complete property taxation services for NRIs with compliance and tax efficiency.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Property Taxation for NRIs | SSGA CAs", description: "Complete property taxation services for NRIs with compliance and tax efficiency.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "NRI Tax Filing", href: "/services/nri-services/nri-tax-filing" },
    { name: "Foreign Remittance Compliance", href: "/services/nri-services/foreign-remittance-compliance" },
]

const relatedCategories = [
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "How is rental income from Indian property taxed for NRIs?", answer: "Rental income is taxable in India for NRIs at applicable slab rates after standard deduction of 30% and municipal taxes. TDS at 30% (plus surcharge/cess) is deducted by the tenant under Section 195." },
    { id: 2, question: "What are capital gains on property sale for NRIs?", answer: "Capital gains arise on sale of property. Short-term (held <24 months) taxed at slab rates; Long-term (held ≥24 months) taxed at 20% with indexation benefit. TDS at 20%/30% is deducted by buyer under Section 195." },
    { id: 3, question: "What are Section 54/54EC/54F exemptions?", answer: "Section 54: Exemption on LTCG from residential property by investing in another residential property. Section 54EC: Exemption by investing in specified bonds (NHAI/REC) within 6 months. Section 54F: Exemption on LTCG from any asset by investing in residential property." },
    { id: 4, question: "Can NRIs repatriate sale proceeds?", answer: "Yes, NRIs can repatriate sale proceeds up to USD 1 million per financial year (with RBI approval for higher amounts) subject to tax compliance, Form 15CA/15CB certification, and FEMA regulations." },
    { id: 5, question: "What is the TDS rate on property purchase from NRI?", answer: "Buyer must deduct TDS at 20% (plus surcharge/cess) on LTCG or 30% on STCG under Section 195. Lower/Nil TDS certificate can be obtained under Section 197 to reduce TDS." },
    { id: 6, question: "Do NRIs need to file ITR for property income?", answer: "Yes, NRIs must file ITR (typically ITR-2) to report rental income and capital gains, claim exemptions, and seek TDS refunds if applicable." },
    { id: 7, question: "Can DTAA benefits be claimed on property income?", answer: "Yes, DTAA benefits can be claimed to avoid double taxation on rental income and capital gains, subject to treaty provisions and obtaining TRC/Form 10F." },
    { id: 8, question: "What documents are needed for property tax compliance?", answer: "Property documents, sale/rent agreements, TDS certificates (Form 16A), tax payment challans, investment proofs for exemptions, TRC/Form 10F for DTAA, and repatriation documentation." },
]

export default function PropertyTaxationNRIPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Property Taxation for NRIs">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Property Taxation for NRIs</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Complete property tax compliance and optimization for NRI property investments in India.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Property Taxation for NRIs"
                        mainTitle="Property Taxation for NRIs"
                        mainDescription="Owning property in India is one of the most common forms of investment by NRIs. However, taxation on property income, sale, and repatriation of funds involves complex rules under the Income Tax Act and FEMA regulations. We provide complete property taxation services for NRIs to ensure compliance while optimizing tax efficiency."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Computation of rental income and tax filing",
                            "Guidance on capital gains tax and reinvestment planning (Section 54/54EC/54F)",
                            "Assistance in obtaining Lower/Nil TDS Certificates",
                            "FEMA & RBI compliance for repatriation of funds",
                            "End-to-end documentation (Form 15CA/15CB, TDS compliance, DSC filing)",
                            "Advisory on DTAA benefits to avoid double taxation",
                        ]}
                        whyChoose={[
                            "Specialized expertise in NRI property taxation",
                            "One-stop solution covering income tax + FEMA compliance",
                            "Quick repatriation support with error-free certifications",
                            "Strategic tax planning to minimize liabilities",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Optimize Your NRI Property Investments"
                        ctaSubtitle="Specialized expertise in NRI property taxation. One-stop solution covering income tax + FEMA compliance with quick repatriation support."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="NRI Services"
                        currentSlug="property-taxation-for-nris"
                        currentCategoryHref="/services/nri-services"
                    />
                </div>
            </Layout>
        </>
    )
}