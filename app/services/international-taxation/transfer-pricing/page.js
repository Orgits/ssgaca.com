
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Transfer Pricing Services | SSGA CAs",
    description: "End-to-end transfer pricing services - arm's length pricing, documentation compliance, benchmarking analysis, dispute resolution, safe harbor rules. Compliance with OECD and Indian regulations.",
    keywords: ["Transfer Pricing", "Arm's Length Pricing", "Transfer Pricing Documentation", "Benchmarking", "Country-by-Country Reporting", "Safe Harbor"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/international-taxation/transfer-pricing", siteName: "SSGA CAs", title: "Transfer Pricing Services | SSGA CAs", description: "End-to-end transfer pricing services for compliance with Indian and international tax regulations.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Transfer Pricing Services | SSGA CAs", description: "End-to-end transfer pricing services for compliance with Indian and international tax regulations.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Cross-Border Taxation", href: "/services/international-taxation/cross-border-taxation" },
    { name: "DTAA Advisory", href: "/services/international-taxation/dtaa" },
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
    { id: 1, question: "What is transfer pricing?", answer: "Transfer pricing refers to the pricing of transactions between related parties (associated enterprises) across borders. It must comply with the arm's length principle - prices should be as if the parties were independent." },
    { id: 2, question: "Who needs transfer pricing compliance?", answer: "Any enterprise (Indian or foreign) with international transactions or specified domestic transactions with associated enterprises exceeding prescribed thresholds must comply with transfer pricing regulations." },
    { id: 3, question: "What documentation is required?", answer: "Transfer pricing documentation includes: Master File (global info), Local File (local entity info), Country-by-Country Report (for large MNEs), and supporting benchmarking studies and comparability analysis." },
    { id: 4, question: "What is arm's length pricing?", answer: "Arm's length pricing means the price that would be charged between independent parties in comparable circumstances. Methods include CUP, RPM, Cost Plus, TNMM, and Profit Split as per OECD and Indian rules." },
    { id: 5, question: "What is benchmarking analysis?", answer: "Benchmarking involves identifying comparable independent companies/transactions and analyzing their financial ratios to determine an arm's length range for the tested party's results." },
    { id: 6, question: "What are Safe Harbor Rules?", answer: "Safe Harbor Rules provide predefined arm's length margins for eligible international transactions, simplifying compliance and reducing litigation risk for qualifying taxpayers." },
    { id: 7, question: "Do you handle transfer pricing audits?", answer: "Yes, we provide representation before Transfer Pricing Officers (TPO), Dispute Resolution Panel (DRP), ITAT, and higher appellate forums for transfer pricing adjustments and litigation." },
    { id: 8, question: "What is the penalty for non-compliance?", answer: "Penalties include 2% of transaction value for documentation failure, 100-300% of tax on adjustment for understatement, and potential prosecution. Timely compliance is essential." },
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
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Ensure cross-border and related-party transactions meet arm's length standard with full documentation.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Transfer Pricing"
                        mainTitle="Transfer Pricing"
                        mainDescription="We provide end-to-end Transfer Pricing services to help businesses comply with Indian and international tax regulations while optimizing their global operations. Our services are designed to ensure that all cross-border and related-party transactions meet the arm's length standard and are fully documented to withstand regulatory scrutiny."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Arm's Length Pricing: Determination of fair pricing for international and domestic related-party transactions in line with OECD and Indian regulations",
                            "Documentation Compliance: Preparation and maintenance of transfer pricing documentation, master file, and country-by-country reporting",
                            "Benchmarking Analysis: Conducting industry-specific and transaction-based benchmarking studies to substantiate pricing policies",
                            "Dispute Resolution: Representation before tax authorities and appellate bodies for transfer pricing audits, adjustments, and litigation",
                            "Safe Harbor Rules: Advisory on applicability of safe harbor provisions to simplify compliance and reduce litigation risk",
                        ]}
                        whyChoose={[
                            "Deep expertise in both domestic and international transfer pricing frameworks",
                            "Research-driven approach with sector-specific insights",
                            "Customized solutions aligned with your global business structure",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Achieve Transfer Pricing Compliance & Tax Efficiency"
                        ctaSubtitle="With our Transfer Pricing services, businesses can achieve compliance, minimize disputes, and maintain tax efficiency in their cross-border operations."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Taxation Services"
                        currentSlug="transfer-pricing"
                        currentCategoryHref="/services/international-taxation"
                    />
                </div>
            </Layout>
        </>
    )
}