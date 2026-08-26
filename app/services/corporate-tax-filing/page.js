import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Corporate Tax Filing Services | SSGA CAs",
    description: "Comprehensive corporate tax filing — ITR-6/ITR-7, MAT/AMT compliance, TDS/TCS reconciliation, transfer pricing compliance, tax assessments, appeals & litigation.",
    keywords: ["Corporate Tax Filing", "ITR-6", "ITR-7", "MAT Compliance", "AMT Compliance", "Corporate Tax Advisory"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/corporate-tax-filing", siteName: "SSGA CAs", title: "Corporate Tax Filing Services | SSGA CAs", description: "Comprehensive corporate tax filing with compliance and strategic advisory.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Tax Filing Services | SSGA CAs", description: "Comprehensive corporate tax filing with compliance and strategic advisory.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("corporate-tax-filing")
const relatedCategories = getRelatedCategories("/services/taxation")

const faqs = [
    { id: 1, question: "Which ITR form do companies file?", answer: "Companies file ITR-6 (or ITR-7 for charitable/religious trusts)." },
    { id: 2, question: "What is MAT/AMT?", answer: "Minimum Alternate Tax (MAT) and Alternate Minimum Tax (AMT) ensure companies pay minimum tax regardless of deductions." },
    { id: 3, question: "Do you handle transfer pricing compliance?", answer: "Yes, we ensure transfer pricing compliance for international transactions." },
    { id: 4, question: "Can you assist with tax assessments?", answer: "Yes, we assist with tax assessments, appeals, and litigation." },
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
                        mainDescription="Corporate taxation in India is governed by complex laws, frequent regulatory changes, and strict compliance requirements. At SSGA CAs, we provide comprehensive corporate tax filing services to ensure your company remains fully compliant while optimizing tax efficiency."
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
                        currentCategoryHref="/services/taxation"/>
                </div>
            </Layout>
        </>
    )
}