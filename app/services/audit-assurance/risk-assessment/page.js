
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Risk Assessment Services | SSGA CAs",
    description: "Comprehensive risk assessment services to proactively identify, evaluate, and manage potential threats. Financial, operational, compliance, and strategic risk analysis with mitigation strategies.",
    keywords: ["Risk Assessment", "Risk Management", "Business Risk", "Compliance Risk", "Risk Mitigation"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/audit-assurance/risk-assessment", siteName: "SSGA CAs", title: "Risk Assessment Services | SSGA CAs", description: "Comprehensive risk assessment services to proactively identify and manage business risks.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Risk Assessment Services | SSGA CAs", description: "Comprehensive risk assessment services to proactively identify and manage business risks.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Statutory Audit", href: "/services/audit-assurance/statutory-audit" },
    { name: "Internal Audit", href: "/services/audit-assurance/internal-audit" },
    { name: "Forensic Audit", href: "/services/audit-assurance/forensic-audit" },
    { name: "Due Diligence", href: "/services/audit-assurance/due-diligence" },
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
    { id: 1, question: "What is risk assessment?", answer: "Risk assessment is a systematic process to identify, evaluate, and prioritize potential risks that could impact an organization's objectives, operations, or compliance." },
    { id: 2, question: "What types of risks do you assess?", answer: "We assess financial, operational, compliance, strategic, regulatory, cyber, and reputational risks across all business functions." },
    { id: 3, question: "How do you conduct risk assessment?", answer: "Our methodology includes identification of key risk areas, evaluation of internal controls and governance mechanisms, analysis of vulnerabilities, industry benchmarking, and recommendations for mitigation strategies and business continuity planning." },
    { id: 4, question: "Do you provide risk mitigation strategies?", answer: "Yes, we provide actionable recommendations for mitigation strategies, control improvements, and business continuity planning tailored to your risk profile." },
    { id: 5, question: "Is this a one-time or ongoing service?", answer: "We offer both one-time comprehensive risk assessments and ongoing risk management programs with periodic reviews and monitoring." },
    { id: 6, question: "What industries do you serve?", answer: "We have expertise across diverse industries including manufacturing, services, IT, financial services, healthcare, real estate, and more." },
    { id: 7, question: "Can you help with regulatory risk compliance?", answer: "Yes, we assess compliance risks and help implement frameworks to meet regulatory requirements across applicable laws and standards." },
    { id: 8, question: "How do I know if my business needs risk assessment?", answer: "If you're experiencing growth, regulatory changes, operational issues, planning transactions, or seeking to strengthen governance, a risk assessment is valuable." },
]

export default function RiskAssessmentPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Risk Assessment">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Risk Assessment Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Proactively identify, evaluate, and manage potential threats to your business operations.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Risk Assessment"
                        mainTitle="Risk Assessment"
                        mainDescription="We provide comprehensive Risk Assessment services to help organizations proactively identify, evaluate, and manage potential threats to their business operations. Our approach is designed to safeguard businesses from financial, operational, compliance, and strategic risks while enhancing resilience and long-term sustainability."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Identification of key risk areas across business functions",
                            "Evaluation of internal controls and governance mechanisms",
                            "Analysis of financial, regulatory, and operational vulnerabilities",
                            "Industry-specific risk benchmarking and impact assessment",
                            "Recommendations for mitigation strategies and business continuity planning",
                        ]}
                        whyChoose={[
                            "Expertise across diverse industries with practical insights",
                            "Structured methodology ensuring thorough risk coverage",
                            "Actionable solutions tailored to your business environment",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Build Business Resilience with Risk Intelligence"
                        ctaSubtitle="By partnering with us, businesses not only mitigate risks but also strengthen governance, improve decision-making, and achieve greater confidence in pursuing growth opportunities."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Audit & Assurance Services"
                        currentSlug="risk-assessment"
                        currentCategoryHref="/services/audit-assurance"
                    />
                </div>
            </Layout>
        </>
    )
}