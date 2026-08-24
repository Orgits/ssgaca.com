
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "NRI Tax Filing Services | SSGA CAs",
    description: "Simplified NRI tax filing - residential status assessment, income computation, DTAA benefits, ITR-2/3 filing, TDS refund claims, repatriation support. Maximum refund optimization.",
    keywords: ["NRI Tax Filing", "NRI ITR", "DTAA Benefits", "TDS Refund", "Repatriation", "Non-Resident Indian Tax"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/nri-services/nri-tax-filing", siteName: "SSGA CAs", title: "NRI Tax Filing Services | SSGA CAs", description: "Simplified NRI tax filing with maximum refund optimization and full compliance.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "NRI Tax Filing Services | SSGA CAs", description: "Simplified NRI tax filing with maximum refund optimization and full compliance.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Foreign Remittance Compliance", href: "/services/nri-services/foreign-remittance-compliance" },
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
    { id: 1, question: "Who needs to file NRI tax returns?", answer: "NRIs with income exceeding the basic exemption limit in India (₹2.5 lakh for individuals below 60) must file ITR. This includes rental income, capital gains, interest, dividends, and other Indian-source income." },
    { id: 2, question: "Which ITR form should NRIs use?", answer: "NRIs typically file ITR-2 (for individuals/HUFs without business income) or ITR-3 (with business/professional income). The correct form depends on income sources." },
    { id: 3, question: "How is residential status determined?", answer: "Residential status is based on physical presence in India during the financial year and preceding 4 years. It determines whether global income or only Indian income is taxable." },
    { id: 4, question: "Can NRIs claim DTAA benefits?", answer: "Yes, NRIs can claim DTAA benefits to avoid double taxation on income taxable in both India and their country of residence. This requires a Tax Residency Certificate (TRC) and Form 10F." },
    { id: 5, question: "What about TDS refunds for NRIs?", answer: "If TDS deducted exceeds actual tax liability, NRIs can claim refunds by filing ITR. We assist in TDS reconciliation with Form 26AS and refund claims." },
    { id: 6, question: "Can you help with repatriation of funds?", answer: "Yes, we assist with repatriation of funds abroad including Form 15CA/15CB certification, RBI compliance, and documentation for smooth bank processing." },
    { id: 7, question: "What are Lower/Nil TDS certificates?", answer: "Under Section 197, NRIs can apply for Lower/Nil TDS certificates to reduce upfront TDS deduction on income like rent, capital gains, or interest. We assist in obtaining these certificates." },
    { id: 8, question: "What is the filing deadline for NRIs?", answer: "The due date is typically July 31 of the assessment year (or October 31 if audit is required). We ensure timely filing to avoid penalties and interest." },
]

export default function NRITaxFilingPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="NRI Tax Filing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">NRI Tax Filing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Simplify NRI tax filing with expert guidance and maximum refund optimization.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="NRI Tax Filing"
                        mainTitle="NRI Tax Filing"
                        mainDescription="Managing taxes from abroad can be complex. We simplify NRI tax filing and ensure full compliance with Indian laws while maximizing benefits available under the Income Tax Act."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Assess your residential status and tax liability",
                            "Compute income & apply eligible deductions",
                            "Optimize tax exposure with DTAA benefits",
                            "File the right ITR (ITR-2/3) on time",
                            "Assist in TDS refund claims & repatriation of funds abroad",
                            "Guidance on tax exemptions, deductions, and foreign tax credits",
                            "Lower/Nil TDS certificate assistance to reduce upfront tax liability",
                        ]}
                        whyChoose={[
                            "Expertise in NRI taxation with years of experience",
                            "End-to-end support – from tax planning to compliance",
                            "Hassle-free filing with maximum refund optimization",
                            "Quick turnaround and reliable advisory",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Simplify Your NRI Tax Filing"
                        ctaSubtitle="End-to-end support – from tax planning to compliance. Hassle-free filing with maximum refund optimization."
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