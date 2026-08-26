
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Resident Director Services | SSGA CAs",
    description: "Resident Director services for foreign companies entering India - qualified resident director appointment (182+ days stay), statutory compliance, board meeting support, ROC liaison, corporate governance oversight. Companies Act 2013 compliance.",
    keywords: ["Resident Director", "Foreign Company India", "Companies Act 2013", "182 Days Stay", "Board Meetings", "ROC Compliance", "India Entry"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/business-infrastructure/resident-director", siteName: "SSGA CAs", title: "Resident Director Services | SSGA CAs", description: "Qualified Resident Director for foreign companies incorporating in India.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Resident Director Services | SSGA CAs", description: "Qualified Resident Director for foreign companies incorporating in India.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Virtual Office Services", href: "/services/business-infrastructure/virtual-office" },
]

const relatedCategories = [
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What is a Resident Director?", answer: "A Resident Director is a person who has stayed in India for at least 182 days in the previous calendar year. The Companies Act, 2013 requires every Indian company to have at least one Resident Director." },
    { id: 2, question: "Why do foreign companies need a Resident Director?", answer: "Foreign companies incorporating in India must appoint at least one Resident Director to comply with the Companies Act, 2013. This is a mandatory legal requirement." },
    { id: 3, question: "What does your Resident Director service include?", answer: "We provide appointment of a qualified Resident Director, ensuring statutory compliance with ROC, support in board meetings and filings, liaison with authorities, and corporate governance oversight." },
    { id: 4, question: "Can the Resident Director be a foreign national?", answer: "Yes, a foreign national can be a Resident Director if they meet the 182-day stay requirement in India during the previous calendar year." },
    { id: 5, question: "What are the responsibilities of a Resident Director?", answer: "The Resident Director has the same duties and liabilities as any director under the Companies Act, including fiduciary duties, compliance oversight, and governance responsibilities." },
    { id: 6, question: "How do you ensure confidentiality?", answer: "Our panel of professionals maintains complete confidentiality and integrity of company affairs, with formal confidentiality agreements and professional indemnity." },
    { id: 7, question: "Do you support ongoing compliance?", answer: "Yes, we provide support not just for incorporation but also for ongoing compliance, board meetings, filings, and governance throughout the year." },
    { id: 8, question: "Can you help with other India entry requirements?", answer: "Yes, we offer a one-stop solution covering company formation, taxation, FEMA compliance, and other regulatory requirements for foreign businesses entering India." },
]

export default function ResidentDirectorPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Resident Director Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Resident Director Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Meet the mandatory Resident Director requirement for foreign companies in India.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Resident Director Services"
                        mainTitle="Resident Director Services"
                        mainDescription="According to the Companies Act, 2013, every company incorporated in India must have at least one Resident Director — a person who has stayed in India for a minimum of 182 days during the previous calendar year. For foreign companies and startups entering India, fulfilling this requirement can be challenging. We provide Resident Director Services to ensure smooth company incorporation and ongoing compliance."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Appointing a qualified Resident Director in compliance with Indian laws",
                            "Ensuring statutory compliance with ROC and regulatory authorities",
                            "Maintaining confidentiality & integrity of company affairs",
                            "Support in Board Meetings & Filings – Signing necessary forms, resolutions, and documents",
                            "Liaison with Authorities – Assisting in communication with banks, ROC, and government bodies",
                            "Corporate Governance Oversight – Ensuring the company operates within legal frameworks",
                        ]}
                        whyChoose={[
                            "Experienced panel of professionals available as Resident Directors",
                            "Complete confidentiality and professionalism in handling company matters",
                            "Support not just for incorporation, but also for ongoing compliance and governance",
                            "One-stop solution covering company formation, taxation, FEMA, and compliance for foreign businesses",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Enter India Market with Compliance Confidence"
                        ctaSubtitle="Qualified Resident Directors, full statutory compliance, and ongoing governance support for your Indian entity."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Business Infrastructure Services"
                        currentSlug="resident-director-services"
                        currentCategoryHref="/services/business-infrastructure"
                    />
                </div>
            </Layout>
        </>
    )
}