
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Business Restructuring Services | SSGA CAs",
    description: "Strategic business restructuring - mergers, demergers, amalgamations, acquisition structuring, capital restructuring, entity conversion, debt restructuring, NCLT/ROC/SEBI/RBI approvals.",
    keywords: ["Business Restructuring", "Mergers", "Demergers", "Amalgamations", "Capital Restructuring", "Debt Restructuring", "NCLT"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/corporate-compliance/business-restructuring", siteName: "SSGA CAs", title: "Business Restructuring Services | SSGA CAs", description: "Strategic advisory and execution support for business restructuring.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Business Restructuring Services | SSGA CAs", description: "Strategic advisory and execution support for business restructuring.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Company Formation", href: "/services/corporate-compliance/company-formation" },
    { name: "LLP Registration", href: "/services/corporate-compliance/llp-registration" },
    { name: "Corporate Governance", href: "/services/corporate-compliance/corporate-governance" },
    { name: "ROC Compliances", href: "/services/corporate-compliance/roc-compliances" },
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
    { id: 1, question: "What is business restructuring?", answer: "Business restructuring involves reorganizing a company's legal, ownership, operational, or financial structure to improve efficiency, compliance, and growth. It includes mergers, demergers, amalgamations, acquisitions, and capital restructuring." },
    { id: 2, question: "When should a company consider restructuring?", answer: "Companies consider restructuring for growth (acquisitions, mergers), efficiency (demergers, spin-offs), financial distress (debt restructuring), regulatory compliance, or strategic realignment." },
    { id: 3, question: "What restructuring services do you offer?", answer: "We offer mergers, demergers, amalgamations, acquisition structuring, capital restructuring, entity conversion (partnership to LLP, private to public), debt restructuring, and regulatory approval assistance (NCLT, ROC, SEBI, RBI)." },
    { id: 4, question: "How long does restructuring take?", answer: "Timeline varies significantly: 6-18 months for NCLT-approved schemes, 3-6 months for simpler restructuring, depending on complexity, approvals required, and stakeholder consensus." },
    { id: 5, question: "Do you handle NCLT proceedings?", answer: "Yes, we provide end-to-end support for NCLT proceedings including petition drafting, hearings coordination, creditor/shareholder meetings, and regulatory compliance for scheme approval." },
    { id: 6, question: "What are the tax implications?", answer: "Restructuring can have significant tax implications including capital gains, stamp duty, GST, and carry-forward losses. We provide comprehensive tax advisory to optimize the structure." },
    { id: 7, question: "Can you help with cross-border restructuring?", answer: "Yes, we handle cross-border mergers, inbound/outbound acquisitions, and restructuring involving foreign entities with FEMA, RBI, and international tax compliance." },
    { id: 8, question: "What makes your restructuring services different?", answer: "Multidisciplinary expertise in tax, legal, and finance; comprehensive solutions from planning to execution; and end-to-end support including regulatory approvals and post-restructuring compliance." },
]

export default function BusinessRestructuringPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Business Restructuring">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Business Restructuring</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Realign operations, structure, and ownership for efficiency, compliance, and growth.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Business Restructuring"
                        mainTitle="Business Restructuring"
                        mainDescription="We provide strategic advisory and execution support for Business Restructuring, helping companies realign their operations, structure, and ownership to achieve efficiency, compliance, and growth. Our focus is to deliver solutions that enhance business value while ensuring regulatory adherence."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Mergers, demergers, and amalgamations",
                            "Acquisition structuring and buyouts",
                            "Capital restructuring, including reduction or reorganization of share capital",
                            "Conversion of business entities (e.g., partnership to LLP, private to public company)",
                            "Advisory on corporate debt restructuring and revival schemes",
                            "Assistance with regulatory approvals from NCLT, ROC, SEBI, RBI, and other authorities",
                        ]}
                        whyChoose={[
                            "Experienced professionals with multidisciplinary expertise in tax, legal, and finance",
                            "Comprehensive solutions tailored to client needs and industry requirements",
                            "End-to-end support from planning and structuring to regulatory compliance and execution",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Strengthen Governance & Position for Growth"
                        ctaSubtitle="With our Business Restructuring services, organizations can strengthen governance, improve operational efficiency, and position themselves for long-term sustainable growth."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate Compliance Services"
                        currentSlug="business-restructuring"
                        currentCategoryHref="/services/corporate-compliance"
                    />
                </div>
            </Layout>
        </>
    )
}