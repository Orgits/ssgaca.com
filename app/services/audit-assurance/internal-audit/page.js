
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Internal Audit Services | SSGA CAs",
    description: "Internal audit services to strengthen internal controls, improve risk management, and enhance operational efficiency. Process audits for procurement, sales, HR, and compliance with internal policies.",
    keywords: ["Internal Audit", "Risk Management", "Internal Controls", "Process Audit", "Governance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgaca.com/services/audit-assurance/internal-audit",
        siteName: "SSGA CAs",
        title: "Internal Audit Services | SSGA CAs",
        description: "Internal audit services to strengthen internal controls and improve risk management.",
        images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Internal Audit Services | SSGA CAs",
        description: "Internal audit services to strengthen internal controls and improve risk management.",
        images: ["/assets/images/logo/ssgaca-logo.svg"],
    },
}

const siblingServices = [
    { name: "Statutory Audit", href: "/services/audit-assurance/statutory-audit" },
    { name: "Forensic Audit", href: "/services/audit-assurance/forensic-audit" },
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
    { id: 1, question: "What is internal audit?", answer: "Internal audit is an independent, objective assurance and consulting activity designed to add value and improve an organization's operations by evaluating and improving the effectiveness of risk management, control, and governance processes." },
    { id: 2, question: "How is internal audit different from statutory audit?", answer: "Statutory audit is legally mandated and focuses on financial statement opinion for external stakeholders. Internal audit is voluntary, focuses on risk management, internal controls, and operational efficiency, and reports to management/audit committee." },
    { id: 3, question: "What areas do you cover in internal audit?", answer: "We cover review and evaluation of internal control systems, assessment of risk management framework, process audits for procurement, sales, HR, and other key functions, compliance with internal policies and regulatory requirements, and recommendations for cost savings and efficiency improvements." },
    { id: 4, question: "Do you provide continuous monitoring?", answer: "Yes, we offer continuous monitoring and reporting for timely decision-making, helping management identify issues early and take corrective action." },
    { id: 5, question: "Can you customize the audit program for our industry?", answer: "Absolutely. We design customized audit programs tailored to your industry, business size, and specific risk areas." },
    { id: 6, question: "What is the outcome of an internal audit?", answer: "You receive a detailed report with findings, risk ratings, root cause analysis, and practical recommendations to strengthen governance, processes, and controls." },
    { id: 7, question: "How often should internal audit be conducted?", answer: "Frequency depends on risk profile and regulatory requirements. Typically annually or quarterly for high-risk areas, with continuous monitoring for critical processes." },
    { id: 8, question: "Do you help implement recommendations?", answer: "Yes, we provide support for implementation of recommendations and follow-up reviews to ensure corrective actions are effective." },
]

export default function InternalAuditPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Internal Audit">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Internal Audit Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Strengthen internal controls, improve risk management, and enhance operational efficiency with our internal audit services.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Internal Audit"
                        mainTitle="Internal Audit"
                        mainDescription="Our Internal Audit services are designed to help organizations strengthen their internal controls, improve risk management, and enhance operational efficiency. We don't just review records — we partner with management to identify gaps, recommend solutions, and support sustainable business growth."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Review and evaluation of internal control systems",
                            "Assessment of risk management framework",
                            "Process audits for procurement, sales, HR, and other key functions",
                            "Compliance with internal policies and regulatory requirements",
                            "Recommendations for cost savings and efficiency improvements",
                            "Continuous monitoring and reporting for timely decision-making",
                        ]}
                        whyChoose={[
                            "Independent and objective review by experienced professionals",
                            "Customized audit programs tailored to your industry and business size",
                            "Practical recommendations to strengthen governance and processes",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Strengthen Your Internal Controls"
                        ctaSubtitle="Our internal audit approach ensures that businesses can safeguard assets, prevent fraud, and achieve strategic objectives with confidence."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Audit & Assurance Services"
                        currentSlug="internal-audit"
                        currentCategoryHref="/services/audit-assurance"
                    />
                </div>
            </Layout>
        </>
    )
}