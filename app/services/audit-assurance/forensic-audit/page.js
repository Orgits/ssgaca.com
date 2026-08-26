
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Forensic Audit Services | SSGA CAs",
    description: "Specialized forensic audit services to detect fraud, investigate financial irregularities, and prevent future risks. Investigation of suspected fraud, tracing of funds, and litigation support.",
    keywords: ["Forensic Audit", "Fraud Investigation", "Financial Forensics", "Litigation Support", "Fraud Detection"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgaca.com/services/audit-assurance/forensic-audit",
        siteName: "SSGA CAs",
        title: "Forensic Audit Services | SSGA CAs",
        description: "Specialized forensic audit services to detect fraud and investigate financial irregularities.",
        images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Forensic Audit Services | SSGA CAs",
        description: "Specialized forensic audit services to detect fraud and investigate financial irregularities.",
        images: ["/assets/images/logo/ssgaca-logo.svg"],
    },
}

const siblingServices = [
    { name: "Statutory Audit", href: "/services/audit-assurance/statutory-audit" },
    { name: "Internal Audit", href: "/services/audit-assurance/internal-audit" },
    { name: "Due Diligence", href: "/services/audit-assurance/due-diligence" },
    { name: "Risk Assessment", href: "/services/audit-assurance/risk-assessment" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What is forensic audit?", answer: "Forensic audit is a specialized examination of financial records to detect fraud, investigate financial irregularities, and gather evidence suitable for use in legal proceedings." },
    { id: 2, question: "When do you need a forensic audit?", answer: "When there is suspected fraud, misappropriation of funds, financial misconduct, disputes between partners/shareholders, or regulatory investigations requiring detailed financial analysis." },
    { id: 3, question: "What does a forensic audit involve?", answer: "Investigation of suspected fraud, analysis of accounting records and electronic data, tracing of funds and identification of irregular transactions, assistance in litigation support, and recommendations for strengthening anti-fraud controls." },
    { id: 4, question: "Can findings be used in court?", answer: "Yes, our forensic audit reports are prepared to meet evidentiary standards and can be used in legal proceedings, arbitration, and regulatory hearings." },
    { id: 5, question: "Do you use data analytics tools?", answer: "Yes, we use modern tools and data analytics for accurate results, including transaction testing, pattern analysis, and anomaly detection in large datasets." },
    { id: 6, question: "Is the investigation confidential?", answer: "Absolutely. We maintain strict confidentiality and objectivity throughout sensitive investigations, with secure handling of all data and findings." },
    { id: 7, question: "How long does a forensic audit take?", answer: "Timeline varies based on scope and complexity. Typically 4-12 weeks for investigation and reporting. We provide a detailed timeline after initial assessment." },
    { id: 8, question: "Do you provide post-investigation support?", answer: "Yes, we provide recommendations for strengthening anti-fraud controls and compliance systems, and can assist with implementation and follow-up reviews." },
]

export default function ForensicAuditPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Forensic Audit">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Forensic Audit Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Detect fraud, investigate financial irregularities, and prevent future risks with our specialized forensic audit services.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Forensic Audit"
                        mainTitle="Forensic Audit"
                        mainDescription="We provide specialized Forensic Audit services to help organizations detect fraud, investigate financial irregularities, and prevent future risks. Our forensic experts combine accounting, auditing, and investigative skills to uncover the truth behind complex financial transactions."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Investigation of suspected fraud, misappropriation, or financial misconduct",
                            "Analysis of accounting records, electronic data, and supporting documents",
                            "Tracing of funds and identification of irregular transactions",
                            "Assistance in litigation support and dispute resolution",
                            "Recommendations for strengthening anti-fraud controls and compliance systems",
                        ]}
                        whyChoose={[
                            "Team of highly skilled CAs, CS, and forensic experts",
                            "Use of modern tools and data analytics for accurate results",
                            "Confidential and objective approach to sensitive investigations",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Uncover Financial Truth with Forensic Expertise"
                        ctaSubtitle="Our forensic audits not only uncover issues but also provide actionable insights to minimize risks, improve governance, and restore stakeholder confidence."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Audit & Assurance Services"
                        currentSlug="forensic-audit"
                        currentCategoryHref="/services/audit-assurance"
                    />
                </div>
            </Layout>
        </>
    )
}