
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "ROC Compliances Services | SSGA CAs",
    description: "Complete ROC compliance - annual returns (AOC-4, MGT-7), statutory registers, event-based filings (director changes, shareholding, registered office), board meetings, secretarial audit.",
    keywords: ["ROC Compliance", "Annual Returns", "AOC-4", "MGT-7", "Statutory Registers", "Secretarial Audit", "Event-Based Filings"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/corporate-compliance/roc-compliances", siteName: "SSGA CAs", title: "ROC Compliances Services | SSGA CAs", description: "Complete ROC compliance services for companies and LLPs.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "ROC Compliances Services | SSGA CAs", description: "Complete ROC compliance services for companies and LLPs.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Company Formation", href: "/services/corporate-compliance/company-formation" },
    { name: "LLP Registration", href: "/services/corporate-compliance/llp-registration" },
    { name: "Corporate Governance", href: "/services/corporate-compliance/corporate-governance" },
    { name: "Business Restructuring", href: "/services/corporate-compliance/business-restructuring" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What are ROC compliances?", answer: "ROC compliances are mandatory filings and statutory requirements under the Companies Act, 2013 and LLP Act that companies and LLPs must fulfill with the Registrar of Companies." },
    { id: 2, question: "What annual returns need to be filed?", answer: "Companies must file AOC-4 (financial statements) and MGT-7 (annual return) annually. LLPs file Form 11 (annual return) and Form 8 (statement of accounts & solvency)." },
    { id: 3, question: "What are event-based filings?", answer: "Event-based filings include changes in directors, shareholding, registered office, authorized capital, charges, and other structural changes that require intimation to ROC within prescribed timelines." },
    { id: 4, question: "What happens if we miss ROC filing deadlines?", answer: "Late filings attract additional fees (up to 12x normal fee), and prolonged non-compliance can lead to penalties, prosecution, and company strike-off. Directors may also face disqualification." },
    { id: 5, question: "Do you maintain statutory registers?", answer: "Yes, we maintain all statutory registers including register of members, directors, charges, loans & investments, and related party transactions as required by law." },
    { id: 6, question: "What is secretarial audit?", answer: "Secretarial audit is an independent audit of compliance with applicable laws, mandatory for certain companies (listed, public with high turnover/borrowings). It covers Companies Act, SEBI, FEMA, and sector-specific laws." },
    { id: 7, question: "Can you handle compliance for multiple entities?", answer: "Yes, we manage ROC compliances for group companies, subsidiaries, and multiple entities with centralized tracking and timely filing calendars." },
    { id: 8, question: "How do you ensure timely filings?", answer: "We use automated compliance calendars, proactive reminders, and dedicated teams to ensure all filings are completed well before deadlines with error-free documentation." },
]

export default function ROCCompliancesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="ROC Compliances">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">ROC Compliances</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Stay fully compliant with Companies Act and LLP Act - timely, accurate, error-free filings.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="ROC Compliances"
                        mainTitle="ROC Compliances"
                        mainDescription="We provide complete support for ROC (Registrar of Companies) Compliances, ensuring that your business remains fully compliant with the requirements of the Companies Act, 2013 and LLP Act. Timely and accurate filings not only help avoid penalties but also enhance corporate credibility."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Preparation and filing of annual returns and financial statements (AOC-4, MGT-7, etc.)",
                            "Maintenance of statutory registers and records",
                            "Filing of resolutions, agreements, and event-based compliances (e.g., change of directors, shareholding, registered office)",
                            "Advisory on board meetings, general meetings, and statutory disclosures",
                            "Compliance review and secretarial audit support for companies and LLPs",
                        ]}
                        whyChoose={[
                            "Expert team of Company Secretaries and Chartered Accountants",
                            "Proactive approach to ensure timely filings and error-free compliance",
                            "End-to-end solutions for both annual and event-based compliances",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Focus on Growth While We Manage Compliance"
                        ctaSubtitle="With our ROC Compliance services, businesses can focus on growth while we manage their statutory obligations seamlessly."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate Compliance Services"
                        currentSlug="roc-compliances"
                        currentCategoryHref="/services/corporate-compliance"
                    />
                </div>
            </Layout>
        </>
    )
}