
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Corporate Tax Filing Services | SSGA CAs",
    description: "Comprehensive corporate tax filing - ITR-6/ITR-7, MAT/AMT compliance, TDS/TCS reconciliation, transfer pricing compliance, tax assessments, appeals & litigation.",
    keywords: ["Corporate Tax Filing", "ITR-6", "ITR-7", "MAT Compliance", "AMT Compliance", "Corporate Tax Advisory"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/taxation/corporate-tax-filing", siteName: "SSGA CAs", title: "Corporate Tax Filing Services | SSGA CAs", description: "Comprehensive corporate tax filing with compliance and strategic advisory.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Tax Filing Services | SSGA CAs", description: "Comprehensive corporate tax filing with compliance and strategic advisory.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Income Tax Litigation", href: "/services/taxation/income-tax-litigation" },
    { name: "Corporate Law Disputes", href: "/services/taxation/corporate-law-disputes" },
    { name: "Personal Tax Filing", href: "/services/taxation/personal-tax-filing" },
]

const relatedCategories = [
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "Which ITR form do companies file?", answer: "Companies file ITR-6 (for companies other than those claiming exemption under Section 11) and ITR-7 (for companies required to furnish return under Sections 139(4A), 139(4B), 139(4C), 139(4D))." },
    { id: 2, question: "What is MAT and AMT?", answer: "Minimum Alternate Tax (MAT) applies to companies under Section 115JB at 15% of book profit. Alternate Minimum Tax (AMT) applies to non-corporate taxpayers at 18.5% of adjusted total income. Both ensure minimum tax payment." },
    { id: 3, question: "What is the corporate tax filing deadline?", answer: "Companies must file ITR by October 31 of the assessment year (extended to November 30 for transfer pricing cases). Advance tax is payable in quarterly installments (June 15, Sept 15, Dec 15, March 15)." },
    { id: 4, question: "Do you handle TDS/TCS compliance?", answer: "Yes, we provide TDS/TCS reconciliation with Form 26AS and GST returns, quarterly TDS return filing (Forms 24Q, 26Q, 27Q), and Form 16/16A issuance." },
    { id: 5, question: "Can you assist with transfer pricing compliance?", answer: "Yes, we provide transfer pricing documentation, benchmarking studies, master file, country-by-country reporting, and representation in transfer pricing audits and disputes." },
    { id: 6, question: "What tax incentives are available for companies?", answer: "Incentives include Section 80-IA/IB (infrastructure), 10AA (SEZ), 35AD (specified business), startup exemptions (Section 80-IAC), R&D deductions (Section 35), and various state-level incentives." },
    { id: 7, question: "Do you represent companies in tax assessments?", answer: "Yes, we represent companies in assessment proceedings, reassessments, appeals before CIT(A), ITAT, High Court, and Supreme Court, and assist with advance rulings and settlement commission." },
    { id: 8, question: "How do you ensure accuracy in corporate tax filing?", answer: "We follow a multi-level review process, automated reconciliation tools, compliance checklists, and stay updated with latest CBDT notifications, judicial precedents, and legislative changes." },
]

export default function CorporateTaxFilingPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Corporate Tax Filing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Corporate Tax Filing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Comprehensive corporate tax solutions ensuring compliance while optimizing tax efficiency.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Corporate Tax Filing"
                        mainTitle="Corporate Tax Filing"
                        mainDescription="Corporate taxation in India is governed by complex laws, frequent regulatory changes, and strict compliance requirements. We provide comprehensive corporate tax filing services to ensure your company remains fully compliant while optimizing tax efficiency."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Computation of Total Income & Tax Liability as per applicable laws",
                            "Filing of ITR for Companies (ITR-6 / ITR-7, as applicable)",
                            "Minimum Alternate Tax (MAT) & AMT Compliance",
                            "TDS/TCS Reconciliation with Form 26AS and GST returns",
                            "Advisory on Deductions & Incentives available under Income Tax Act",
                            "Transfer Pricing Compliance for international transactions",
                            "Assistance with Tax Assessments, Appeals & Litigation",
                            "Advance Tax & Quarterly Filings for accurate compliance",
                        ]}
                        whyChoose={[
                            "Team of experienced Chartered Accountants and tax professionals",
                            "Industry-specific expertise for manufacturing, services, IT, real estate, startups, and more",
                            "End-to-end support covering compliance, advisory, and litigation",
                            "Efficient and accurate filings with quick turnaround",
                            "Strategic advisory to minimize tax risks and maximize savings",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Ensure Corporate Tax Compliance & Efficiency"
                        ctaSubtitle="From startups to large corporations, we deliver tailored solutions that align with your business goals."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Taxation & Litigation Services"
                        currentSlug="corporate-tax-filing"
                        currentCategoryHref="/services/taxation"
                    />
                </div>
            </Layout>
        </>
    )
}